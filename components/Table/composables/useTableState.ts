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

  // Computed list of all available variants (Presets + User Saved)
  const allVariants = computed(() => {
    const presets = variants.value.map((v) => ({ ...v, isPreset: true }))
    return [...presets, ...userVariants.value]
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
      const existingKeys = new Set(columns.value.map((c) => String(c.key)))
      const restored = state.orderedColumnKeys.filter((k) => existingKeys.has(k))
      const restoredSet = new Set(restored)
      columns.value.forEach((c) => {
        const k = String(c.key)
        if (!restoredSet.has(k)) {
          restored.push(k)
        }
      })
      orderedColumnKeys.value = restored
    }

    // Restore hidden
    if (state.hiddenColumns && Array.isArray(state.hiddenColumns)) {
      hiddenColumns.value = new Set(state.hiddenColumns)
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
    [columnWidths, orderedColumnKeys, hiddenColumns, footerOperations, activeVariantName],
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
  }
}
