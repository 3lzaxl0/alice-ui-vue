<script setup lang="ts" generic="T">
import { toRef, ref, computed, watch, provide, nextTick, onMounted, onUnmounted } from 'vue'

import TableToolbar from './TableToolbar.vue'
import TableHeader from './TableHeader.vue'
import TableBody from './TableBody.vue'
import TableFooter from './TableFooter.vue'
import TablePagination from './TablePagination.vue'
import { TABLE_LAYOUT_VERSION_KEY } from './tableInjection'

// Imports from Types and Composables
import type { Column, TableVariant } from '../../types'
import { useTableColumns } from './composables/useTableColumns'
import { useTableData } from './composables/useTableData'
import { useSelection } from './composables/useSelection'
import { useTableState } from './composables/useTableState'
import { useTableGroups } from './composables/useTableGroups'
import { useVirtualScroll } from './composables/useVirtualScroll'
import { useTableExport } from './composables/useTableExport'
import { useAliceToast } from '../../index'

/* -------------------------------------------------------------------------- */
/*                                    TYPES                                   */
/* -------------------------------------------------------------------------- */
// Re-exporting Column for usage in parent components
export type { Column }

interface Props<T> {
  columns: Column<T>[]
  data: T[]
  loading?: boolean
  mode?: 'auto' | 'fixed' // auto = fill height, fixed = height based on content
  pagination?: boolean
  itemsPerPage?: number
  // Virtual Scroll Props
  rowHeight?: number // px
  buffer?: number // number of items to render outside viewport
  // Selection Props
  selectionType?: 'none' | 'single' | 'multiple'
  selected?: T[]
  // Appearance Props
  striped?: boolean
  // Persistence & Variants
  tableId?: string
  variants?: TableVariant[]
  hideVariants?: boolean
  hideShadow?: boolean
  showDividers?: boolean
  visibleRows?: number
  groupBy?: string
  collapsibleGroups?: boolean
  wrap?: boolean
}

const props = withDefaults(defineProps<Props<T>>(), {
  loading: false,
  mode: 'fixed',
  itemsPerPage: 10,
  rowHeight: undefined,
  buffer: 6,
  selectionType: 'none',
  selected: () => [],
  striped: true,
  variants: () => [],
  hideVariants: false,
  hideShadow: false,
  showDividers: false,
  collapsibleGroups: true,
  wrap: false,
})

defineOptions({
  name: 'AliceTable',
})

const emit = defineEmits<{
  (e: 'sort-change', sort: { column: string | null; direction: 'asc' | 'desc' | null }): void
  (e: 'filter-change', filters: Record<string, { value: unknown; operator: string }>): void
  (e: 'update:selected', selected: T[]): void
  (e: 'selection-change', selected: T[]): void
}>()

/* -------------------------------------------------------------------------- */
/*                                 BASE STATE                                 */
/* -------------------------------------------------------------------------- */
// Declared above all composables so synchronous `{ immediate: true }` watchers
// (such as `useVirtualScroll` -> `hasBoundedViewport`) never hit TDZ errors.
const tableContainer = ref<HTMLElement | null>(null)
const isFullscreen = ref(false)
const isMobile = ref(false)
const layoutVersion = ref(0)
provide(TABLE_LAYOUT_VERSION_KEY, layoutVersion)

const updateIsMobile = () => {
  isMobile.value = window.innerWidth < 1024 // Follows lg breakpoint
}

/* -------------------------------------------------------------------------- */
/*                                COMPOSABLES                                 */
/* -------------------------------------------------------------------------- */

// 1. Data Logic
const {
  currentPage,
  totalPages,
  currentSortColumn,
  currentSortDirection,
  activeFilters,
  openFilterColumn,
  processedData,
  displayedData,
  handleSort,
  toggleFilter,
  applyFilter,
  clearFilter,
  prevPage,
  nextPage,
} = useTableData(
  toRef(props, 'columns'),
  toRef(props, 'data'),
  toRef(props, 'pagination'),
  toRef(props, 'itemsPerPage'),
)

// 2. Columns Logic
const {
  columnWidths,
  orderedColumnKeys,
  hiddenColumns,
  visibleColumns,
  stickyOffsets,
  stickyRightOffsets,
  startResize,
  handleDragStart,
  handleDragOver,
  handleDrop,
  handleDragEnd,
  toggleColumnVisibility,
  draggingColumnKey,
  dropIndicator,
} = useTableColumns(toRef(props, 'columns'), toRef(props, 'selectionType'))

// 3. Selection Logic
const {
  selectedSet,
  getItemKey,
  isAllSelected,
  isIndeterminate,
  hasSelection,
  toggleSelection,
  toggleSelectAll,
  setSelection,
} = useSelection(
  toRef(props, 'selectionType'),
  toRef(props, 'selected'),
  processedData,
  toRef(props, 'columns') as unknown as import('vue').Ref<Column<T>[]>,
  (newSelected) => {
    emit('update:selected', newSelected)
    emit('selection-change', newSelected)
  },
)

// 3.1 Selection Drag Logic
const selectionDragActive = ref(false)
const selectionDragMode = ref<'select' | 'deselect'>('select')

function handleSelectionDragStart(item: T) {
  if (props.selectionType === 'none') return

  if (props.selectionType === 'single') {
    toggleSelection(item)
    return
  }

  selectionDragActive.value = true
  const currentlySelected = selectedSet.value.has(getItemKey(item))
  selectionDragMode.value = currentlySelected ? 'deselect' : 'select'
  // Toggle the first item immediately
  setSelection(item, selectionDragMode.value === 'select')
}

function handleSelectionDragHover(item: T) {
  if (!selectionDragActive.value) return
  setSelection(item, selectionDragMode.value === 'select')
}

function handleSelectionDragEnd() {
  selectionDragActive.value = false
}

// 4. State & Persistence Logic
const footerOperations = ref<Record<string, string>>({})
const {
  saveState,
  applyVariant,
  saveVariant,
  deleteVariant,
  resetToDefault,
  allVariants,
  activeVariantName,
  isActiveVariantDirty,
} = useTableState(
  toRef(props, 'tableId'),
  columnWidths,
  orderedColumnKeys,
  hiddenColumns,
  footerOperations,
  toRef(props, 'variants'),
  toRef(props, 'columns'),
  currentSortColumn,
  currentSortDirection,
)

// 4.5 Row Grouping & Effective Row Height (auto-adjusts for wrapped columns)
const hasWrapEnabled = computed(
  () => props.wrap || visibleColumns.value.some((col) => col.wrap === true),
)
const effectiveRowHeight = computed(
  () => props.rowHeight ?? (hasWrapEnabled.value ? 45 : 35),
)

const { renderRows, toggleGroup } = useTableGroups(
  displayedData as unknown as import('vue').Ref<T[]>,
  toRef(props, 'groupBy'),
  toRef(props, 'collapsibleGroups'),
)

// 5. Virtual Scroll (active only when scrollViewport itself has a bounded vertical height)
const hasBoundedViewport = computed(
  () => isFullscreen.value || Boolean(props.visibleRows) || props.mode === 'auto',
)

const {
  scrollViewport,
  viewportHeight,
  viewportWidth,
  isScrolledLeft,
  isScrolledRight,
  virtualState,
  virtualData,
  isVirtual,
  handleScroll,
  updateHorizontalScroll,
} = useVirtualScroll(
  renderRows,
  hasBoundedViewport,
  toRef(props, 'pagination'),
  effectiveRowHeight,
  toRef(props, 'buffer'),
)

// Shared layout resize signal for TableCellText (eliminates per-cell ResizeObserver instances)
watch(
  [viewportWidth, viewportHeight, columnWidths, orderedColumnKeys, hiddenColumns],
  () => {
    layoutVersion.value++
    nextTick(() => updateHorizontalScroll())
  },
  { deep: true },
)

// Sticky boundary keys for lateral scroll shadows
const lastFrozenLeftKey = computed<string | null>(() => {
  let last: string | null = null
  for (const col of visibleColumns.value) {
    if (col.frozen) {
      last = String(col.key)
    }
  }
  if (!last && props.selectionType !== 'none') {
    return '__selection__'
  }
  return last
})

const firstFrozenRightKey = computed<string | null>(() => {
  for (const col of visibleColumns.value) {
    if (col.frozenRight) {
      return String(col.key)
    }
  }
  return null
})

const shadowLeftKey = computed<string | null>(() =>
  isScrolledLeft.value ? lastFrozenLeftKey.value : null,
)
const shadowRightKey = computed<string | null>(() =>
  isScrolledRight.value ? firstFrozenRightKey.value : null,
)

// 6. Export Logic
const { add: addToast } = useAliceToast()

const { exportToExcel } = useTableExport(
  displayedData, // We export only what is currently filtered & sorted visually
  visibleColumns, // We export only the columns visible to the user and in their current order
  toRef(props, 'tableId'),
  toRef(props, 'groupBy'),
)

const isExporting = ref(false)

const handleExport = async () => {
  if (isExporting.value) return
  isExporting.value = true

  try {
    const success = await exportToExcel()
    if (success) {
      addToast({
        title: 'Exportación completada',
        message: 'El archivo Excel se ha descargado exitosamente.',
        type: 'success',
      })
    } else {
      throw new Error('Export returned false')
    }
  } catch (error) {
    // Assert error as Error object to access message safely
    const errorMessage =
      error instanceof Error ? error.message : 'Hubo un problema al generar el archivo Excel.'
    addToast({
      title: 'Error de Exportación',
      message: errorMessage,
      type: 'error',
    })
  } finally {
    isExporting.value = false
  }
}

/* -------------------------------------------------------------------------- */
/*                                    STATE                                   */
/* -------------------------------------------------------------------------- */
// View Transition Helper
const transitionId = computed(() =>
  props.tableId ? `alice-table-${props.tableId}` : 'alice-table-default',
)

// Table layout: always use table-layout:fixed so explicit column widths are
// respected from the start. Columns WITH width → exact px. Columns WITHOUT
// width → share remaining space equally (table-layout:fixed default behavior).
// The table minWidth ensures horizontal scroll activates when total exceeds viewport.
const tableComputedStyle = computed(() => {
  const selectionColWidth = props.selectionType !== 'none' ? 48 : 0

  let totalFixed = selectionColWidth
  let totalAutoMin = 0

  for (const col of visibleColumns.value) {
    const explicitWidth = columnWidths.value[String(col.key)] || col.width
    if (explicitWidth) {
      totalFixed += parseInt(explicitWidth, 10) || 150
    } else {
      // Auto columns: use their minWidth or a sensible default
      const min = col.minWidth ? parseInt(col.minWidth, 10) || 150 : 150
      totalAutoMin += min
    }
  }

  return {
    tableLayout: 'fixed' as const,
    width: '100%',
    minWidth: `${totalFixed + totalAutoMin}px`,
  }
})

/* -------------------------------------------------------------------------- */
/*                                RESPONSIVENESS                              */
/* -------------------------------------------------------------------------- */
onMounted(() => {
  updateIsMobile()
  window.addEventListener('resize', updateIsMobile)
  window.addEventListener('mouseup', handleSelectionDragEnd)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateIsMobile)
  window.removeEventListener('mouseup', handleSelectionDragEnd)
})

// Centralized logic for whether the table should have a fixed height
// This is TRUE if:
// 1. the user explicitly provided visibleRows
// 2. the mode is auto but we are on mobile (and not in fullscreen)
const isFixedMode = computed(() => {
  if (isFullscreen.value) return false
  if (props.visibleRows) return true
  return props.mode === 'auto' && isMobile.value
})

// Computed viewport style for strict fixed heights
const viewportStyle = computed(() => {
  const style: Record<string, string> = {
    overflowAnchor: 'none',
    willChange: 'scroll-position',
  }

  if (isFixedMode.value || props.mode === 'auto') {
    // Use `layout paint` instead of `strict`: `strict` enables `size` containment,
    // which can collapse flex scroll viewports to 0px during resize / layout transitions.
    style.contain = 'layout paint'
  }

  if (isFixedMode.value) {
    const effectiveVisibleRows = props.visibleRows || 10
    const pxHeight = effectiveVisibleRows * effectiveRowHeight.value
    style.height = `${pxHeight}px`
    style.minHeight = `${pxHeight}px`
    style.maxHeight = `${pxHeight}px`
    style.flex = 'none'
  }
  return style
})

// High-Performance Drag & Drop logic using native DOM bypassing Vue reactivity
const dropIndicatorEl = ref<HTMLElement | null>(null)
const isDraggingDropIndicator = ref(false)
let dragViewportRect: DOMRect | null = null

function onDragStartMain(e: DragEvent, key: string) {
  handleDragStart(e, key)
  if (scrollViewport.value) {
    dragViewportRect = scrollViewport.value.getBoundingClientRect()
  }
  isDraggingDropIndicator.value = true
}

function onGlobalDragOver(e: DragEvent) {
  const target = e.target as HTMLElement
  const cell = target.closest('[data-col-key]') as HTMLElement
  if (!cell) return
  const key = cell.getAttribute('data-col-key')
  if (!key) return

  // Pass cell to compute correct dimension halves
  handleDragOver(e, key, cell)

  if (dropIndicator.value && dropIndicatorEl.value) {
    const rect = cell.getBoundingClientRect()
    const viewport = scrollViewport.value
    if (viewport && dragViewportRect) {
      const scrollLeft = viewport.scrollLeft
      const relativeLeft = rect.left - dragViewportRect.left + scrollLeft

      const newLeft = dropIndicator.value.side === 'left' ? relativeLeft : relativeLeft + rect.width
      const newHeight = viewport.scrollHeight

      // Apply styles natively skipping Vue renderer entirely!
      dropIndicatorEl.value.style.left = `${newLeft}px`
      dropIndicatorEl.value.style.height = `${newHeight}px`
    }
  }
}

function onGlobalDrop(e: DragEvent) {
  handleDrop(e)
  isDraggingDropIndicator.value = false
  dragViewportRect = null
}

function onDragEndMain() {
  handleDragEnd()
  isDraggingDropIndicator.value = false
  dragViewportRect = null
}

// UI Helpers
function toggleFullscreen() {
  const doc = document as unknown as { startViewTransition?: (cb: () => void) => void }
  if (doc.startViewTransition) {
    doc.startViewTransition(() => {
      isFullscreen.value = !isFullscreen.value
    })
  } else {
    isFullscreen.value = !isFullscreen.value
  }
}

// Save Variant Helper
const handleSaveVariant = (name: string) => {
  saveVariant(name)
}

const handleUpdateActiveVariant = () => {
  const active = allVariants.value.find((v) => v.name === activeVariantName.value)
  if (active && !active.isPreset) {
    saveVariant(active.label)
  }
}

// Emit sort & filter changes for external use
watch([currentSortColumn, currentSortDirection], ([column, direction]) => {
  emit('sort-change', { column, direction })
})

watch(
  activeFilters,
  (newFilters) => {
    emit('filter-change', newFilters as Record<string, { value: unknown; operator: string }>)
  },
  { deep: true },
)

// Expose Variant Methods for external usage or UI component
defineExpose({
  saveState,
  applyVariant,
  clearFilter,
  saveVariant,
})
</script>

<template>
  <div class="alice-table-root" style="display: contents">
    <Teleport to="body" :disabled="!isFullscreen">
      <div
        ref="tableContainer"
        class="flex flex-col border border-gray-100 dark:border-white/10 alice-table-container rounded-alice-md"
        :style="{ 'view-transition-name': transitionId }"
        :class="[
          isFullscreen
            ? 'fixed inset-0 z-alice-modal m-0 h-screen w-screen p-2 md:p-4 bg-white dark:bg-slate-950 shadow-2xl overflow-hidden'
            : ['relative', !hideShadow ? 'shadow-alice-panel' : '', 'bg-white dark:bg-transparent', 'w-full', 'max-w-full'],
          isFixedMode ? 'h-fit' : 'flex-1 min-h-0',
        ]"
      >
      <!-- Toolbar -->
      <TableToolbar
        :has-selection="hasSelection"
        :selected-count="selectedSet.size"
        :data-count="processedData.length"
        :is-fullscreen="isFullscreen"
        :hide-variants="hideVariants"
        :table-id="tableId"
        :columns="columns as Column<T>[]"
        :hidden-columns="hiddenColumns"
        :all-variants="allVariants"
        :active-variant-name="activeVariantName"
        :is-active-variant-dirty="isActiveVariantDirty"
        :is-exporting="isExporting"
        @toggle-fullscreen="toggleFullscreen"
        @export="handleExport"
        @reset-to-default="resetToDefault"
        @toggle-column="toggleColumnVisibility"
        @save-variant="handleSaveVariant"
        @update-active-variant="handleUpdateActiveVariant"
        @delete-variant="deleteVariant"
        @apply-variant="applyVariant"
        @save-state="saveState"
      >
        <template v-if="$slots['selection-actions']" #selection-actions>
          <slot name="selection-actions" :selected="Array.from(selectedSet)" />
        </template>
        <template v-if="$slots['toolbar-actions']" #toolbar-actions="slotProps">
          <slot name="toolbar-actions" v-bind="slotProps" />
        </template>
      </TableToolbar>

      <!-- Table Content -->
      <div
        ref="scrollViewport"
        class="overflow-auto custom-scrollbar relative alice-smooth-scroll"
        :class="[!pagination ? 'rounded-b-xl' : '', !isFixedMode ? 'flex-1 min-h-0' : '']"
        :style="viewportStyle"
        @scroll.passive="handleScroll"
      >
        <!-- Modern Vertical Drop Indicator (Managed Natively) -->
        <transition name="alice-fade">
          <div
            v-show="isDraggingDropIndicator"
            ref="dropIndicatorEl"
            class="absolute top-0 w-0.5 bg-primary-500 z-alice-popover pointer-events-none shadow-[0_0_15px_rgba(var(--color-primary-500-rgb),0.5)] transition-all duration-300 ease-out"
          >
            <!-- Top Ornament -->
            <div
              class="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary-500 rounded-full border-2 border-white dark:border-slate-800 shadow-[0_0_10px_rgba(var(--color-primary-500-rgb),0.8)] z-10"
            >
              <div class="absolute inset-0 animate-ping rounded-full bg-primary-400 opacity-20"></div>
            </div>

            <!-- Decorative Line Gradient -->
            <div
              class="absolute inset-0 bg-linear-to-b from-primary-400 via-primary-500 to-primary-400 opacity-80"
            ></div>

            <!-- Bottom Ornament -->
            <div
              class="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-primary-500 rounded-full border-2 border-white dark:border-slate-800 shadow-[0_0_10px_rgba(var(--color-primary-500-rgb),0.8)] z-10"
            >
              <div class="absolute inset-0 animate-ping rounded-full bg-primary-400 opacity-20"></div>
            </div>
          </div>
        </transition>

        <table
          class="w-full text-left border-separate border-spacing-0"
          :style="tableComputedStyle"
          @dragover.prevent="onGlobalDragOver"
          @drop.prevent="onGlobalDrop"
        >
          <colgroup>
            <col v-if="selectionType !== 'none'" style="width: 48px; min-width: 48px" />
            <col
              v-for="col in visibleColumns"
              :key="`col-${String(col.key)}`"
              :style="{
                width: columnWidths[String(col.key)] || col.width,
                minWidth: col.minWidth,
                maxWidth: col.maxWidth,
              }"
            />
          </colgroup>

          <TableHeader
            :data="data"
            :visible-columns="visibleColumns as Column<T>[]"
            :selection-type="selectionType"
            :is-all-selected="isAllSelected"
            :is-indeterminate="isIndeterminate"
            :current-sort-column="currentSortColumn"
            :current-sort-direction="currentSortDirection"
            :active-filters="activeFilters"
            :open-filter-column="openFilterColumn"
            :column-widths="columnWidths"
            :sticky-offsets="stickyOffsets"
            :sticky-right-offsets="stickyRightOffsets"
            :dragging-column-key="draggingColumnKey"
            :show-dividers="showDividers"
            :shadow-left-key="shadowLeftKey"
            :shadow-right-key="shadowRightKey"
            @toggle-select-all="toggleSelectAll"
            @sort="(key: string) => handleSort(key, true)"
            @filter-toggle="toggleFilter"
            @filter-apply="applyFilter"
            @filter-clear="clearFilter"
            @filter-close="openFilterColumn = null"
            @resize-start="startResize"
            @drag-start="onDragStartMain"
            @drag-end="onDragEndMain"
          />

          <TableBody
            :loading="loading"
            :processed-data="processedData as any"
            :is-virtual="isVirtual"
            :virtual-data="virtualData as any"
            :render-rows="renderRows as any"
            :visible-columns="visibleColumns as any"
            :selection-type="selectionType"
            :selected-set="selectedSet as any"
            :striped="striped"
            :row-height="effectiveRowHeight"
            :sticky-offsets="stickyOffsets"
            :sticky-right-offsets="stickyRightOffsets"
            :column-widths="columnWidths"
            :virtual-state="virtualState"
            :get-item-key="getItemKey"
            :dragging-column-key="draggingColumnKey"
            :show-dividers="showDividers"
            :collapsible-groups="collapsibleGroups"
            :wrap="wrap"
            :shadow-left-key="shadowLeftKey"
            :shadow-right-key="shadowRightKey"
            @toggle-selection="toggleSelection as any"
            @selection-drag-start="handleSelectionDragStart"
            @selection-drag-hover="handleSelectionDragHover"
            @toggle-group="toggleGroup"
          >
            <!-- Forward all slots to TableBody -->
            <template v-for="(_, name) in $slots" #[name]="slotProps">
              <slot :name="name" v-bind="slotProps" />
            </template>
          </TableBody>

          <TableFooter
            :visible-columns="visibleColumns as Column<T>[]"
            :processed-data="processedData as T[]"
            :selection-type="selectionType"
            :sticky-offsets="stickyOffsets"
            :sticky-right-offsets="stickyRightOffsets"
            :column-widths="columnWidths"
            :show-dividers="showDividers"
            :shadow-left-key="shadowLeftKey"
            :shadow-right-key="shadowRightKey"
            v-model:footer-operations="footerOperations"
          />
        </table>
      </div>

      <!-- Pagination -->
      <TablePagination
        v-if="pagination"
        :current-page="currentPage"
        :total-pages="totalPages"
        @prev-page="prevPage"
        @next-page="nextPage"
      />
      </div>
    </Teleport>
  </div>
</template>

