<script setup lang="ts">
import { ref, computed } from 'vue'
import AliceSearchList from './SearchList.vue'
import AliceSidebarItem from '../../components/Sidebar/SidebarItem.vue'
import AliceSidebarGroup from '../../components/Sidebar/SidebarGroup.vue'
import type { SearchListOption } from './SearchList.vue'

interface ShowcaseItem {
  label: string
  props: Record<string, unknown>
}

interface ShowcaseSection {
  title: string
  wrapInCard?: boolean
  items: ShowcaseItem[]
}

defineProps<{
  componentName: string
  stateProps: Record<string, unknown>
  label?: string
  sections?: ShowcaseSection[]
}>()

interface NavItem {
  id: number
  label: string
  group: string
}

const items: NavItem[] = [
  { id: 0, label: 'Dashboard', group: 'General' },
  { id: 1, label: 'Reportes', group: 'General' },
  { id: 2, label: 'AliceButton', group: 'Componentes' },
  { id: 3, label: 'AliceTable', group: 'Componentes' },
  { id: 4, label: 'AliceCard', group: 'Componentes' },
  { id: 5, label: 'AliceInput', group: 'Entradas' },
  { id: 6, label: 'AliceSelect', group: 'Entradas' },
  { id: 7, label: 'AliceSearchInput', group: 'Entradas' },
]

const activeIndex = ref(2)

const searchOptions = computed<SearchListOption[]>(() =>
  items.map((item) => ({
    label: item.label,
    value: item.id,
    description: item.group,
  })),
)

const groups = computed(() => {
  const g: Record<string, NavItem[]> = {}
  items.forEach((item) => {
    if (!g[item.group]) g[item.group] = []
    g[item.group].push(item)
  })
  return g
})

function onSelectSearch(result: SearchListOption) {
  activeIndex.value = Number(result.value)
}
</script>

<template>
  <div class="w-full h-[420px]">
    <AliceSearchList
      title="Componentes y Diseños"
      search-placeholder="Buscar componente..."
      :search-options="searchOptions"
      :active-index="activeIndex"
      active-item-class="showcase-active-item"
      @select-search="onSelectSearch"
    >
      <div v-for="(group, groupName) in groups" :key="groupName" class="mb-4">
        <AliceSidebarGroup :title="String(groupName)" />
        <div class="flex flex-col gap-0.5 mt-1">
          <AliceSidebarItem
            v-for="item in group"
            :key="item.id"
            :label="item.label"
            :active="activeIndex === item.id"
            :class="{ 'showcase-active-item': activeIndex === item.id }"
            :expanded="true"
            is-button
            @click="activeIndex = item.id"
          />
        </div>
      </div>
    </AliceSearchList>
  </div>
</template>
