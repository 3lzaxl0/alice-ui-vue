<script setup lang="ts" generic="T">
import { ChevronRight, Loader2 } from 'lucide-vue-next'
import TableRow from './TableRow.vue'
import type { Column } from '../../types'
import type { TableRenderRow } from './composables/useTableGroups'

defineOptions({
  name: 'AliceTableBody',
})

const props = defineProps<{
  loading: boolean
  processedData: T[]
  isVirtual: boolean
  virtualData: TableRenderRow<T>[]
  renderRows: TableRenderRow<T>[]
  visibleColumns: Column<T>[]
  selectionType: 'none' | 'single' | 'multiple'
  selectedSet: Set<unknown>
  striped: boolean
  rowHeight: number
  stickyOffsets: Record<string, string>
  stickyRightOffsets: Record<string, string>
  columnWidths: Record<string, string>
  virtualState: {
    paddingTop: number
    paddingBottom: number
  }
  getItemKey: (item: T) => unknown
  draggingColumnKey: string | null
  showDividers: boolean
  collapsibleGroups: boolean
  wrap: boolean
  shadowLeftKey?: string | null
  shadowRightKey?: string | null
}>()

const emit = defineEmits<{
  (e: 'toggle-selection', item: T): void
  (e: 'selection-drag-start', item: T): void
  (e: 'selection-drag-hover', item: T): void
  (e: 'toggle-group', groupValue: string): void
}>()

function resolveRenderKey(entry: TableRenderRow<T>): string {
  if (entry.kind === 'group-header') {
    return entry.key
  }
  const rawKey = props.getItemKey(entry.item)
  if (typeof rawKey === 'string' || typeof rawKey === 'number') {
    return `row-${entry.dataIndex}-${rawKey}`
  }
  // Never fall back to String(object) ("[object Object]"), which caused duplicate
  // Vue vnode keys and made zebra row backgrounds flicker/swap during virtual scrolling.
  return `row-${entry.dataIndex}`
}
</script>

<template>
  <tbody class="shadow-sm text-sm text-gray-600 dark:text-gray-300">
    <!-- Loading State -->
    <tr v-if="loading">
      <td
        :colspan="visibleColumns.length + (selectionType !== 'none' ? 1 : 0)"
        class="px-6 py-12 text-center text-gray-400"
      >
        <div class="flex flex-col items-center gap-2">
          <Loader2 class="animate-spin text-primary-500" :size="24" />
          <span>Cargando datos...</span>
        </div>
      </td>
    </tr>

    <!-- Empty State -->
    <tr v-else-if="processedData.length === 0">
      <td
        :colspan="visibleColumns.length + (selectionType !== 'none' ? 1 : 0)"
        class="px-6 py-12 text-center text-gray-400 sticky left-0 w-full bg-white dark:bg-slate-950"
      >
        No se encontraron registros
      </td>
    </tr>

    <!-- Virtual Scroll: Top Spacer -->
    <tr
      v-if="!loading && isVirtual && virtualState.paddingTop > 0"
      aria-hidden="true"
      :style="{ height: virtualState.paddingTop + 'px' }"
    >
      <td
        :colspan="visibleColumns.length + (selectionType !== 'none' ? 1 : 0)"
        class="p-0 border-0"
      ></td>
    </tr>

    <!-- Rows & Group Headers Rendering -->
    <template v-if="!loading && processedData.length > 0">
      <template
        v-for="(entry, index) in isVirtual ? virtualData : renderRows"
        :key="resolveRenderKey(entry)"
      >
        <tr
          v-if="entry.kind === 'group-header'"
          :style="{ height: rowHeight + 'px' }"
          class="bg-slate-100/90 dark:bg-slate-800/80 transition-colors select-none"
          :class="
            collapsibleGroups
              ? 'cursor-pointer hover:bg-slate-200/70 dark:hover:bg-slate-800'
              : ''
          "
          @click="collapsibleGroups && emit('toggle-group', entry.groupValue)"
        >
          <td
            :colspan="visibleColumns.length + (selectionType !== 'none' ? 1 : 0)"
            class="p-0 border-b border-gray-200 dark:border-slate-700"
            :style="{ height: rowHeight + 'px' }"
          >
            <div class="sticky left-0 w-fit flex items-center gap-2 px-3 h-full">
              <ChevronRight
                v-if="collapsibleGroups"
                :size="15"
                class="text-primary-600 dark:text-primary-400 transition-transform duration-200 shrink-0"
                :class="entry.collapsed ? '' : 'rotate-90'"
              />
              <span
                class="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200"
              >
                {{ entry.groupValue || 'Sin grupo' }}
              </span>
            </div>
          </td>
        </tr>

        <TableRow
          v-else
          :item="entry.item"
          :index="index"
          :global-index="entry.dataIndex"
          :visible-columns="visibleColumns"
          :selection-type="selectionType"
          :is-selected="selectedSet.has(getItemKey(entry.item))"
          :striped="striped"
          :row-height="rowHeight"
          :sticky-offsets="stickyOffsets"
          :sticky-right-offsets="stickyRightOffsets"
          :column-widths="columnWidths"
          :dragging-column-key="draggingColumnKey"
          :show-dividers="showDividers"
          :wrap="wrap"
          :shadow-left-key="shadowLeftKey"
          :shadow-right-key="shadowRightKey"
          @toggle-selection="emit('toggle-selection', $event)"
          @selection-drag-start="emit('selection-drag-start', $event)"
          @selection-drag-hover="emit('selection-drag-hover', $event)"
        >
          <!-- Forward all slots to TableRow -->
          <template v-for="(_, name) in $slots" #[name]="slotProps">
            <slot :name="name" v-bind="slotProps" />
          </template>
        </TableRow>
      </template>
    </template>

    <!-- Virtual Scroll: Bottom Spacer -->
    <tr
      v-if="!loading && isVirtual && virtualState.paddingBottom > 0"
      aria-hidden="true"
      :style="{ height: virtualState.paddingBottom + 'px' }"
    >
      <td
        :colspan="visibleColumns.length + (selectionType !== 'none' ? 1 : 0)"
        class="p-0 border-0"
      ></td>
    </tr>
  </tbody>
</template>
