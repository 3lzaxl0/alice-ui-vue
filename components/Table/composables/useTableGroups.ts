import { computed, ref, type Ref } from 'vue'

export type TableRenderRow<T> =
  | {
      kind: 'group-header'
      key: string
      groupValue: string
      count: number
      collapsed: boolean
    }
  | {
      kind: 'data-row'
      item: T
      dataIndex: number
    }

function resolveGroupValue<T>(item: T, groupByKey: string): string {
  if (!item || typeof item !== 'object') return ''
  if (!groupByKey.includes('.')) {
    const raw = (item as Record<string, unknown>)[groupByKey]
    return raw !== null && raw !== undefined ? String(raw) : ''
  }
  const nested = groupByKey
    .split('.')
    .reduce<unknown>((obj, part) => (obj as Record<string, unknown>)?.[part], item)
  return nested !== null && nested !== undefined ? String(nested) : ''
}

export function useTableGroups<T>(
  sourceData: Ref<T[]>,
  groupBy: Ref<string | undefined>,
  collapsibleGroups: Ref<boolean>,
) {
  const collapsedGroups = ref<Set<string>>(new Set())

  function toggleGroup(groupValue: string) {
    if (!collapsibleGroups.value) return
    const next = new Set(collapsedGroups.value)
    if (next.has(groupValue)) {
      next.delete(groupValue)
    } else {
      next.add(groupValue)
    }
    collapsedGroups.value = next
  }

  const renderRows = computed<TableRenderRow<T>[]>(() => {
    const key = groupBy.value ? String(groupBy.value).trim() : ''
    if (!key) {
      return sourceData.value.map((item, dataIndex) => ({
        kind: 'data-row' as const,
        item,
        dataIndex,
      }))
    }

    // Group items preserving first-seen group order
    const groupMap = new Map<string, T[]>()
    for (const item of sourceData.value) {
      const groupVal = resolveGroupValue(item, key)
      let bucket = groupMap.get(groupVal)
      if (!bucket) {
        bucket = []
        groupMap.set(groupVal, bucket)
      }
      bucket.push(item)
    }

    const flat: TableRenderRow<T>[] = []
    let dataIndex = 0

    for (const [groupValue, items] of groupMap.entries()) {
      const collapsed = collapsibleGroups.value && collapsedGroups.value.has(groupValue)
      flat.push({
        kind: 'group-header',
        key: `__alice_group__:${groupValue}`,
        groupValue,
        count: items.length,
        collapsed,
      })

      if (!collapsed) {
        for (const item of items) {
          flat.push({
            kind: 'data-row',
            item,
            dataIndex: dataIndex++,
          })
        }
      }
    }

    return flat
  })

  return {
    collapsedGroups,
    renderRows,
    toggleGroup,
  }
}
