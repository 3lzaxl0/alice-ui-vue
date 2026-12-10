<script setup lang="ts" generic="T">
import { computed } from 'vue'
import AliceCheckbox from '../../components/Checkbox/Checkbox.vue'
import TableHeaderCell from './TableHeaderCell.vue'
import { tableVariants } from './Table.variants'
import type { Column, FilterValue } from '../../types'

defineOptions({
  name: 'AliceTableHeader',
})

const props = defineProps<{
  data: T[]
  visibleColumns: Column<T>[]
  selectionType: 'none' | 'single' | 'multiple'
  isAllSelected: boolean
  isIndeterminate: boolean
  currentSortColumn: string | null
  currentSortDirection: 'asc' | 'desc' | null
  activeFilters: Record<string, FilterValue>
  openFilterColumn: string | null
  columnWidths: Record<string, string>
  stickyOffsets: Record<string, string>
  stickyRightOffsets: Record<string, string>
  draggingColumnKey: string | null
  showDividers: boolean
  shadowLeftKey?: string | null
  shadowRightKey?: string | null
}>()

const emit = defineEmits<{
  (e: 'toggle-select-all', value: boolean): void
  (e: 'sort', key: string): void
  (e: 'filter-toggle', key: string): void
  (e: 'filter-apply', key: string, filter: FilterValue): void
  (e: 'filter-clear', key: string): void
  (e: 'filter-close'): void
  (e: 'resize-start', event: MouseEvent, key: string): void
  (e: 'drag-start', event: DragEvent, key: string): void
  (e: 'drag-end', event: DragEvent): void
}>()

type HeaderTopItem<Row> =
  | {
      kind: 'single'
      key: string
      col: Column<Row>
    }
  | {
      kind: 'group'
      key: string
      group: string
      cols: Column<Row>[]
      frozen: boolean
      frozenRight: boolean
    }

const hasGroups = computed(() => props.visibleColumns.some((c) => !!c.group?.trim()))

const topRowItems = computed<HeaderTopItem<T>[]>(() => {
  if (!hasGroups.value) return []

  const items: HeaderTopItem<T>[] = []

  for (let i = 0; i < props.visibleColumns.length; i++) {
    const col = props.visibleColumns[i]
    if (!col) continue

    const groupLabel = col.group?.trim()
    if (!groupLabel) {
      items.push({
        kind: 'single',
        key: `single-${String(col.key)}`,
        col,
      })
      continue
    }

    const prev = items[items.length - 1]
    if (
      prev &&
      prev.kind === 'group' &&
      prev.group === groupLabel &&
      prev.frozen === !!col.frozen &&
      prev.frozenRight === !!col.frozenRight
    ) {
      prev.cols.push(col)
    } else {
      items.push({
        kind: 'group',
        key: `group-${i}-${groupLabel}`,
        group: groupLabel,
        cols: [col],
        frozen: !!col.frozen,
        frozenRight: !!col.frozenRight,
      })
    }
  }

  return items
})

const subRowColumns = computed<Column<T>[]>(() => {
  if (!hasGroups.value) return []
  return props.visibleColumns.filter((c) => !!c.group?.trim())
})

const groupBoundaryKeys = computed<Set<string>>(() => {
  const set = new Set<string>()
  for (const item of topRowItems.value) {
    if (item.kind === 'single') {
      set.add(String(item.col.key))
    } else {
      const lastCol = item.cols[item.cols.length - 1]
      if (lastCol) set.add(String(lastCol.key))
    }
  }
  return set
})

function getGroupLeftOffset(cols: Column<T>[]): string | undefined {
  const first = cols[0]
  return first ? props.stickyOffsets[String(first.key)] : undefined
}

function getGroupRightOffset(cols: Column<T>[]): string | undefined {
  const last = cols[cols.length - 1]
  return last ? props.stickyRightOffsets[String(last.key)] : undefined
}

function isGroupShadowLeft(cols: Column<T>[]): boolean {
  if (!props.shadowLeftKey) return false
  const last = cols[cols.length - 1]
  return !!last && String(last.key) === props.shadowLeftKey
}

function isGroupShadowRight(cols: Column<T>[]): boolean {
  if (!props.shadowRightKey) return false
  const first = cols[0]
  return !!first && String(first.key) === props.shadowRightKey
}

function getOptionsForColumn(col: Column<T>) {
  if (col.filterOptions && col.filterOptions.length > 0) {
    return col.filterOptions
  }

  if (col.type === 'select' && props.data) {
    const key = col.key as keyof T
    const uniqueValues = new Set<unknown>()

    props.data.forEach((item) => {
      const val = item[key]
      if (val !== null && val !== undefined && val !== '') {
        uniqueValues.add(val)
      }
    })

    return Array.from(uniqueValues)
      .map((val) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const label = col.formatter ? col.formatter(val as any) : String(val)
        return { label: String(label), value: val as string | number }
      })
      .sort((a, b) => a.label.localeCompare(b.label))
  }

  return []
}
</script>

<template>
  <thead :class="tableVariants.header">
    <!-- Two-row Grouped Header Mode -->
    <template v-if="hasGroups">
      <tr>
        <th
          v-if="selectionType !== 'none'"
          :rowspan="2"
          :class="[
            tableVariants.selectionCell,
            shadowLeftKey === '__selection__' ? tableVariants.frozenShadowLeft : '',
          ]"
        >
          <AliceCheckbox
            v-if="selectionType === 'multiple'"
            :model-value="isAllSelected"
            :indeterminate="isIndeterminate"
            @update:model-value="emit('toggle-select-all', $event)"
          />
        </th>

        <template v-for="item in topRowItems" :key="item.key">
          <TableHeaderCell
            v-if="item.kind === 'single'"
            :col="item.col"
            :rowspan="2"
            :options="getOptionsForColumn(item.col)"
            :current-sort-column="currentSortColumn"
            :current-sort-direction="currentSortDirection"
            :active-filters="activeFilters"
            :open-filter-column="openFilterColumn"
            :column-widths="columnWidths"
            :sticky-offsets="stickyOffsets"
            :sticky-right-offsets="stickyRightOffsets"
            :dragging-column-key="draggingColumnKey"
            :divided="showDividers || groupBoundaryKeys.has(String(item.col.key))"
            :shadow-left="String(item.col.key) === shadowLeftKey"
            :shadow-right="String(item.col.key) === shadowRightKey"
            @sort="emit('sort', $event)"
            @filter-toggle="emit('filter-toggle', $event)"
            @filter-apply="(key, val) => emit('filter-apply', key, val)"
            @filter-clear="emit('filter-clear', $event)"
            @filter-close="emit('filter-close')"
            @resize-start="(ev, key) => emit('resize-start', ev, key)"
            @drag-start="(ev, key) => emit('drag-start', ev, key)"
            @drag-end="emit('drag-end', $event)"
          />

          <th
            v-else
            :colspan="item.cols.length"
            :class="[
              tableVariants.groupHeaderCell({
                frozen: item.frozen,
                frozenRight: item.frozenRight,
              }),
              item.frozen && isGroupShadowLeft(item.cols) ? tableVariants.frozenShadowLeft : '',
              item.frozenRight && isGroupShadowRight(item.cols)
                ? tableVariants.frozenShadowRight
                : '',
            ]"
            :style="{
              left: item.frozen ? getGroupLeftOffset(item.cols) : undefined,
              right: item.frozenRight ? getGroupRightOffset(item.cols) : undefined,
              overflow: 'hidden',
            }"
            :title="item.group"
          >
            <div class="truncate px-1">
              {{ item.group }}
            </div>
          </th>
        </template>
      </tr>

      <tr v-if="subRowColumns.length > 0">
        <TableHeaderCell
          v-for="col in subRowColumns"
          :key="String(col.key)"
          :col="col"
          :options="getOptionsForColumn(col)"
          :current-sort-column="currentSortColumn"
          :current-sort-direction="currentSortDirection"
          :active-filters="activeFilters"
          :open-filter-column="openFilterColumn"
          :column-widths="columnWidths"
          :sticky-offsets="stickyOffsets"
          :sticky-right-offsets="stickyRightOffsets"
          :dragging-column-key="draggingColumnKey"
          :divided="showDividers || groupBoundaryKeys.has(String(col.key))"
          :shadow-left="String(col.key) === shadowLeftKey"
          :shadow-right="String(col.key) === shadowRightKey"
          @sort="emit('sort', $event)"
          @filter-toggle="emit('filter-toggle', $event)"
          @filter-apply="(key, val) => emit('filter-apply', key, val)"
          @filter-clear="emit('filter-clear', $event)"
          @filter-close="emit('filter-close')"
          @resize-start="(ev, key) => emit('resize-start', ev, key)"
          @drag-start="(ev, key) => emit('drag-start', ev, key)"
          @drag-end="emit('drag-end', $event)"
        />
      </tr>
    </template>

    <!-- Standard Single-row Header Mode -->
    <transition-group v-else name="alice-columns" tag="tr">
      <th
        v-if="selectionType !== 'none'"
        key="selection-header"
        :class="[
          tableVariants.selectionCell,
          shadowLeftKey === '__selection__' ? tableVariants.frozenShadowLeft : '',
        ]"
      >
        <AliceCheckbox
          v-if="selectionType === 'multiple'"
          :model-value="isAllSelected"
          :indeterminate="isIndeterminate"
          @update:model-value="emit('toggle-select-all', $event)"
        />
      </th>

      <TableHeaderCell
        v-for="col in visibleColumns"
        :key="String(col.key)"
        :col="col"
        :options="getOptionsForColumn(col)"
        :current-sort-column="currentSortColumn"
        :current-sort-direction="currentSortDirection"
        :active-filters="activeFilters"
        :open-filter-column="openFilterColumn"
        :column-widths="columnWidths"
        :sticky-offsets="stickyOffsets"
        :sticky-right-offsets="stickyRightOffsets"
        :dragging-column-key="draggingColumnKey"
        :divided="showDividers"
        :shadow-left="String(col.key) === shadowLeftKey"
        :shadow-right="String(col.key) === shadowRightKey"
        @sort="emit('sort', $event)"
        @filter-toggle="emit('filter-toggle', $event)"
        @filter-apply="(key, val) => emit('filter-apply', key, val)"
        @filter-clear="emit('filter-clear', $event)"
        @filter-close="emit('filter-close')"
        @resize-start="(ev, key) => emit('resize-start', ev, key)"
        @drag-start="(ev, key) => emit('drag-start', ev, key)"
        @drag-end="emit('drag-end', $event)"
      />
    </transition-group>
  </thead>
</template>
