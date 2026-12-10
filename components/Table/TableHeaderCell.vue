<script setup lang="ts" generic="T">
import { ArrowUp, ArrowDown, Filter } from 'lucide-vue-next'
import AliceButton from '../../components/Button/Button.vue'
import AlicePopover from '../../components/Popover/Popover.vue'
import TableFilter from './TableFilter.vue'
import { tableVariants } from './Table.variants'
import type { Column, FilterOption, FilterValue } from '../../types'

defineOptions({
  name: 'AliceTableHeaderCell',
})

defineProps<{
  col: Column<T>
  rowspan?: number
  options: FilterOption[]
  currentSortColumn: string | null
  currentSortDirection: 'asc' | 'desc' | null
  activeFilters: Record<string, FilterValue>
  openFilterColumn: string | null
  columnWidths: Record<string, string>
  stickyOffsets: Record<string, string>
  stickyRightOffsets: Record<string, string>
  draggingColumnKey: string | null
  divided: boolean
  shadowLeft?: boolean
  shadowRight?: boolean
}>()

const emit = defineEmits<{
  (e: 'sort', key: string): void
  (e: 'filter-toggle', key: string): void
  (e: 'filter-apply', key: string, filter: FilterValue): void
  (e: 'filter-clear', key: string): void
  (e: 'filter-close'): void
  (e: 'resize-start', event: MouseEvent, key: string): void
  (e: 'drag-start', event: DragEvent, key: string): void
  (e: 'drag-end', event: DragEvent): void
}>()
</script>

<template>
  <th
    :rowspan="rowspan && rowspan > 1 ? rowspan : undefined"
    :class="[
      tableVariants.headerCell({
        sortable: col.sortable !== false,
        frozen: !!col.frozen,
        frozenRight: !!col.frozenRight,
        dragging: draggingColumnKey === String(col.key),
        divided,
      }),
      shadowLeft ? tableVariants.frozenShadowLeft : '',
      shadowRight ? tableVariants.frozenShadowRight : '',
    ]"
    :style="{
      width: columnWidths[String(col.key)] || col.width,
      minWidth: col.minWidth,
      maxWidth: col.maxWidth,
      left: col.frozen ? stickyOffsets[String(col.key)] : undefined,
      right: col.frozenRight ? stickyRightOffsets[String(col.key)] : undefined,
      overflow: 'hidden',
    }"
    :draggable="openFilterColumn !== String(col.key)"
    :data-col-key="String(col.key)"
    @dragstart="emit('drag-start', $event, String(col.key))"
    @dragend="emit('drag-end', $event)"
    @click="col.sortable !== false && emit('sort', String(col.key))"
  >
    <div class="flex items-center gap-1.5 min-w-0">
      <!-- Filter Button -->
      <AlicePopover
        v-if="col.filterable !== false"
        :model-value="openFilterColumn === String(col.key)"
        @update:model-value="(val: boolean) => !val && emit('filter-close')"
        teleport
        placement="bottom-right"
        :offset="8"
        content-class="cursor-default alice-table-filter-popover"
      >
        <template #trigger>
          <div class="relative shrink-0">
            <AliceButton
              variant="primary"
              design="ghost-subtle"
              size="icon-sm"
              @click.stop="emit('filter-toggle', String(col.key))"
              class="hover:bg-gray-200 dark:hover:bg-slate-600 transition-all duration-200"
            >
              <Filter
                :size="13"
                :fill="activeFilters[String(col.key)] ? 'currentColor' : 'none'"
                :class="
                  activeFilters[String(col.key)] ? 'text-primary-600 dark:text-primary-400' : ''
                "
              />
            </AliceButton>

            <div
              v-if="activeFilters[String(col.key)]"
              class="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-primary-500 rounded-full ring-2 ring-white dark:ring-slate-900 pointer-events-none"
            />
          </div>
        </template>

        <TableFilter
          :id="`filter-${String(col.key)}`"
          :name="`filter-${String(col.key)}`"
          :type="col.type || 'text'"
          :options="options"
          :model-value="activeFilters[String(col.key)] || { value: null }"
          @update:model-value="(val: FilterValue) => emit('filter-apply', String(col.key), val)"
          @close="emit('filter-close')"
        />
      </AlicePopover>

      <!-- Header Title -->
      <span
        class="font-bold truncate"
        :title="col.header"
        :class="[
          col.align === 'right' ? 'ml-auto' : '',
          col.align === 'center' ? 'mx-auto' : '',
        ]"
      >
        {{ col.header }}
      </span>

      <!-- Sort Indicators -->
      <div v-if="col.sortable !== false" class="flex flex-col text-gray-400 shrink-0">
        <ArrowUp
          v-if="currentSortColumn === String(col.key) && currentSortDirection === 'asc'"
          :size="13"
          class="text-primary-600"
        />
        <ArrowDown
          v-else-if="currentSortColumn === String(col.key) && currentSortDirection === 'desc'"
          :size="13"
          class="text-primary-600"
        />
        <div v-else class="h-3.5 w-3.5 relative opacity-0 group-hover:opacity-50">
          <ArrowUp :size="13" class="absolute inset-0" />
        </div>
      </div>
    </div>

    <!-- Resize Handle -->
    <div
      class="absolute right-0 top-0 h-full w-1.5 cursor-col-resize hover:bg-primary-400 opacity-0 hover:opacity-100 active:opacity-100 active:bg-primary-600 transition-colors z-30"
      @click.stop
      @mousedown.stop.prevent="emit('resize-start', $event, String(col.key))"
    ></div>
  </th>
</template>
