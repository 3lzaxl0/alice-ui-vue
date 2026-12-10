import { ref, watch, computed, onBeforeUnmount, type Ref } from 'vue'
import type { TableVariant, TableState, Column } from '../../../types'
import { aliceStorage } from '../../../utils/storage'

const TABLE_STATE_SCHEMA_VERSION = 2
const SAVE_DEBOUNCE_MS = 250

export function useTableState<T>(
  tableId: Ref<string | undefined>,
  columnWidths: Ref<Record<string, string>>,
  orderedColumnKeys: Ref<string[]>,
  hiddenColumns: Ref<Set<string>>,
  footerOperations: Ref<Record<string, string>>,
  variants: Ref<TableVariant[]> = ref([]),
  columns: Ref<Column<T>[]>,
  currentSortColumn: Ref<string | null> = ref(null),
  currentSortDirection: Ref<'asc' | 'desc' | null> = ref(null),
) {
  const isReady = ref(false)
  const userVariants = ref<TableVariant[]>([])
  const activeVariantName = ref<string | null>(null)
  let saveTimer: ReturnType<typeof setTimeout> | null = null

  function clearSaveTimer() {
    if (saveTimer !== null) {
      clearTimeout(saveTimer)
      saveTimer = null
    }
  }

  function resolveCodedDefaultSort(): { column: string | null; direction: 'asc' | 'desc' | null } {
    const defaultCol = columns.value.find((c) => c.defaultSort)
    return {
      column: defaultCol ? String(defaultCol.key) : null,
      direction: defaultCol?.defaultSort ?? null,
    }
  }

  function normalizeOrderedKeys(candidateKeys?: string[]): string[] {
    const existingKeys = columns.value.map((c) => String(c.key))
    if (!candidateKeys || !Array.isArray(candidateKeys)) {
      return existingKeys
    }
    const existingSet = new Set(existingKeys)
    const restored = candidateKeys.filter((k) => existingSet.has(k))
    const restoredSet = new Set(restored)
    for (const k of existingKeys) {
      if (!restoredSet.has(k)) {
        restored.push(k)
      }
    }
    return restored
  }

  // Computed list of all available variants (Presets + User Saved)
  const allVariants = computed(() => {
    const presets = variants.value.map((v) => ({ ...v, isPreset: true }))
    return [...presets, ...userVariants.value]
  })

  // Detects whether the current live table configuration diverges from the active saved/preset view
  const isActiveVariantDirty = computed<boolean>(() => {
    if (!activeVariantName.value) return false
    const active = allVariants.value.find((v) => v.name === activeVariantName.value)
    if (!active?.state) return false

    const target = active.state
    const existingKeys = new Set(columns.value.map((c) => String(c.key)))

    // 1. Column widths (for existing columns)
    const targetWidths = target.columnWidths ?? {}
    for (const key of existingKeys) {
      const curW = columnWidths.value[key] || ''
      const tarW = targetWidths[key] || ''
      if (curW !== tarW) return true
    }

    // 2. Column order
    const expectedOrder = normalizeOrderedKeys(target.orderedColumnKeys)
    const currentOrder = orderedColumnKeys.value.filter((k) => existingKeys.has(k))
    if (
      currentOrder.length !== expectedOrder.length ||
      currentOrder.some((k, idx) => k !== expectedOrder[idx])
    ) {
      return true
    }

    // 3. Hidden columns
    const targetHidden = new Set(
      (target.hiddenColumns ?? []).filter((k) => existingKeys.has(k)),
    )
    const currentHidden = Array.from(hiddenColumns.value).filter((k) => existingKeys.has(k))
    if (
      currentHidden.length !== targetHidden.size ||
      currentHidden.some((k) => !targetHidden.has(k))
    ) {
      return true
    }

    // 4. Footer operations
    const expectedFooters: Record<string, string> = {}
    columns.value.forEach((c) => {
      if (c.footer) expectedFooters[String(c.key)] = c.footer
    })
    if (target.footerOperations) {
      Object.assign(expectedFooters, target.footerOperations)
    }
    for (const key of existingKeys) {
      const curOp = footerOperations.value[key] || ''
      const expOp = expectedFooters[key] || ''
      if (curOp !== expOp) return true
    }

    // 5. Active sort
    let expectedSortCol: string | null
    let expectedSortDir: 'asc' | 'desc' | null
    if (target.sortColumn !== undefined || target.sortDirection !== undefined) {
      const hasCol = !!target.sortColumn && existingKeys.has(target.sortColumn)
      expectedSortCol = hasCol ? target.sortColumn! : null
      expectedSortDir = hasCol ? (target.sortDirection ?? null) : null
    } else {
      const def = resolveCodedDefaultSort()
      expectedSortCol = def.column
      expectedSortDir = def.direction
    }
    if (
      (currentSortColumn.value ?? null) !== expectedSortCol ||
      (currentSortDirection.value ?? null) !== expectedSortDir
    ) {
      return true
    }

    return false
  })

  // Reset to default (Props-based)
  function resetToDefault() {
    const cols = columns.value

    // Clear user overrides so code-defined `col.width` values apply directly
    columnWidths.value = {}

    // Reset order
    orderedColumnKeys.value = cols.map((c) => String(c.key))

    // Reset hidden
    hiddenColumns.value = new Set(cols.filter((c) => c.hidden).map((c) => String(c.key)))

    // Reset footers
    const newFooters: Record<string, string> = {}
    cols.forEach((c) => {
      if (c.footer) newFooters[String(c.key)] = c.footer
    })
    footerOperations.value = newFooters

    // Reset sort to code-defined defaultSort
    const defSort = resolveCodedDefaultSort()
    currentSortColumn.value = defSort.column
    currentSortDirection.value = defSort.direction

    activeVariantName.value = null
    saveState()
  }

  function loadState() {
    if (!tableId.value) return

    // 1. Load Last Valid State (Current View)
    const key = `alice-table-state-${tableId.value}`
    const state = aliceStorage.getJSON<TableState | null>(key, null)
    if (state) {
      restoreState(state, { isExplicitVariant: false })
    }

    // 2. Load User Saved Variants
    const variantsKey = `alice-table-variants-${tableId.value}`
    const savedVariants = aliceStorage.getJSON<TableVariant[]>(variantsKey, [])
    userVariants.value = Array.isArray(savedVariants) ? savedVariants : []
  }

  function restoreState(state: TableState, options?: { isExplicitVariant?: boolean }) {
    // Only restore persisted columnWidths if created under schema v2+ (pure user resizes)
    // or when explicitly applying a preset/saved variant. Legacy v1 entries auto-copied
    // coded `col.width` props and would otherwise block code width updates.
    if (options?.isExplicitVariant || state.v === TABLE_STATE_SCHEMA_VERSION) {
      columnWidths.value = state.columnWidths ? { ...state.columnWidths } : {}
    } else {
      columnWidths.value = {}
    }

    // Restore order while preserving newly added columns defined in code
    if (state.orderedColumnKeys && Array.isArray(state.orderedColumnKeys)) {
      orderedColumnKeys.value = normalizeOrderedKeys(state.orderedColumnKeys)
    }

    // Restore hidden (ensure at least 1 column remains visible)
    if (state.hiddenColumns && Array.isArray(state.hiddenColumns)) {
      const nextHidden = new Set(state.hiddenColumns)
      const allKeys = columns.value.map((c) => String(c.key))
      if (allKeys.length > 0 && allKeys.every((k) => nextHidden.has(k))) {
        nextHidden.delete(allKeys[0]!)
      }
      hiddenColumns.value = nextHidden
    }

    // Restore footers
    const newFooters: Record<string, string> = {}
    columns.value.forEach((c) => {
      if (c.footer) newFooters[String(c.key)] = c.footer
    })

    if (state.footerOperations) {
      Object.assign(newFooters, state.footerOperations)
    }
    footerOperations.value = newFooters

    // Restore sort
    if (state.sortColumn !== undefined || state.sortDirection !== undefined) {
      const existingKeys = new Set(columns.value.map((c) => String(c.key)))
      const validCol = !!state.sortColumn && existingKeys.has(state.sortColumn)
      currentSortColumn.value = validCol ? state.sortColumn! : null
      currentSortDirection.value = validCol ? (state.sortDirection ?? null) : null
    } else if (options?.isExplicitVariant) {
      const defSort = resolveCodedDefaultSort()
      currentSortColumn.value = defSort.column
      currentSortDirection.value = defSort.direction
    }

    // Restore active variant
    if (state.activeVariantName !== undefined) {
      activeVariantName.value = state.activeVariantName
    }
  }

  function saveState() {
    clearSaveTimer()
    if (!tableId.value || !isReady.value) return

    const state: TableState = {
      v: TABLE_STATE_SCHEMA_VERSION,
      columnWidths: { ...columnWidths.value },
      orderedColumnKeys: [...orderedColumnKeys.value],
      hiddenColumns: Array.from(hiddenColumns.value),
      footerOperations: { ...footerOperations.value },
      activeVariantName: activeVariantName.value,
      sortColumn: currentSortColumn.value,
      sortDirection: currentSortDirection.value,
    }

    const key = `alice-table-state-${tableId.value}`
    aliceStorage.setJSON(key, state)
  }

  function scheduleSaveState() {
    if (!tableId.value || !isReady.value) return
    clearSaveTimer()
    saveTimer = setTimeout(() => {
      saveTimer = null
      saveState()
    }, SAVE_DEBOUNCE_MS)
  }

  onBeforeUnmount(() => {
    if (saveTimer !== null) {
      saveState()
    }
  })

  function saveVariant(name: string) {
    if (!tableId.value) return

    const currentState: TableState = {
      v: TABLE_STATE_SCHEMA_VERSION,
      columnWidths: { ...columnWidths.value },
      orderedColumnKeys: [...orderedColumnKeys.value],
      hiddenColumns: Array.from(hiddenColumns.value),
      footerOperations: { ...footerOperations.value },
      sortColumn: currentSortColumn.value,
      sortDirection: currentSortDirection.value,
    }

    const variantName = name.toLowerCase().replace(/\s+/g, '-')
    const newVariant: TableVariant = {
      name: variantName,
      label: name,
      state: currentState,
      isPreset: false,
    }

    const docIndex = userVariants.value.findIndex((v) => v.name === variantName)
    if (docIndex >= 0) {
      userVariants.value[docIndex] = newVariant
    } else {
      userVariants.value.push(newVariant)
    }

    activeVariantName.value = variantName
    persistVariants()
  }

  function persistVariants() {
    if (!tableId.value || !isReady.value) return
    const variantsKey = `alice-table-variants-${tableId.value}`
    aliceStorage.setJSON(variantsKey, userVariants.value)
  }

  function deleteVariant(variantName: string) {
    if (!tableId.value) return

    userVariants.value = userVariants.value.filter((v) => v.name !== variantName)
    if (activeVariantName.value === variantName) {
      activeVariantName.value = null
    }

    persistVariants()
  }

  // Debounced auto-save prevents synchronous JSON.stringify + localStorage.setItem
  // on every mousemove frame while dragging a column resize handle.
  watch(
    [
      columnWidths,
      orderedColumnKeys,
      hiddenColumns,
      footerOperations,
      activeVariantName,
      currentSortColumn,
      currentSortDirection,
    ],
    () => {
      if (isReady.value) {
        scheduleSaveState()
      }
    },
    { deep: true },
  )

  watch(
    tableId,
    (newId) => {
      if (newId) {
        loadState()
        isReady.value = true
      }
    },
    { immediate: true },
  )

  function applyVariant(variant: TableVariant) {
    if (!variant.state) return
    restoreState(variant.state, { isExplicitVariant: true })
    activeVariantName.value = variant.name
    saveState()
  }

  return {
    saveState,
    loadState,
    applyVariant,
    saveVariant,
    deleteVariant,
    resetToDefault,
    userVariants,
    allVariants,
    activeVariantName,
    isActiveVariantDirty,
  }
}
