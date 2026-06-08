import type { ComponentDoc } from '../../types'

export const searchListMeta: ComponentDoc = {
  name: 'AliceSearchList',
  description: 'Layout estructural que combina un buscador con autocomplete y una lista agrupada con scroll independiente. Ideal para paneles de navegación o selección donde se necesita buscar y visualizar ítems categorizados. Proporciona auto-scroll automático al ítem activo.',
  category: 'Layout',
  props: [
    { name: 'title', type: 'string', default: "''", description: 'Título visible en el encabezado del panel.' },
    { name: 'searchPlaceholder', type: 'string', default: "'Buscar...'", description: 'Texto placeholder del campo de búsqueda.' },
    { name: 'searchOptions', type: 'SearchListOption[]', default: '[]', description: 'Opciones del autocomplete del buscador. Cada opción tiene label, value y description opcional.' },
    { name: 'activeIndex', type: 'number', default: '-1', description: 'Índice del ítem activo. Al cambiar, el layout hace scroll automático al ítem que tenga la clase activeItemClass.' },
    { name: 'activeItemClass', type: 'string', default: "'search-list-active-item'", description: 'Clase CSS que identifica al ítem activo en el DOM para el auto-scroll.' },
  ],
  demoOptions: [
    { key: 'title', label: 'Título del panel', type: 'text', value: 'Componentes y Diseños' },
    { key: 'searchPlaceholder', label: 'Placeholder buscador', type: 'text', value: 'Buscar componente...' },
  ],
  codeTemplate: () => {
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceSearchList, AliceSidebarItem, AliceSidebarGroup } from '@shared/alice-ui'
import type { SearchListOption } from '@shared/alice-ui'

const items = [
  { id: 0, label: 'Dashboard', group: 'General' },
  { id: 1, label: 'Usuarios', group: 'General' },
  { id: 2, label: 'Botón', group: 'Componentes' },
  { id: 3, label: 'Tabla', group: 'Componentes' },
]

const activeIndex = ref(0)

const searchOptions: SearchListOption[] = items.map((item) => ({
  label: item.label,
  value: item.id,
  description: item.group,
}))

const groups = computed(() => {
  const g: Record<string, typeof items> = {}
  items.forEach((item) => {
    if (!g[item.group]) g[item.group] = []
    g[item.group].push(item)
  })
  return g
})

function onSelectSearch(result: SearchListOption) {
  activeIndex.value = Number(result.value)
}
<\/script>

<template>
  <AliceSearchList
    title="Navegación"
    search-placeholder="Buscar ítem..."
    :search-options="searchOptions"
    :active-index="activeIndex"
    active-item-class="my-active-item"
    @select-search="onSelectSearch"
  >
    <div v-for="(group, groupName) in groups" :key="groupName" class="mb-4">
      <AliceSidebarGroup :title="groupName" />
      <div class="flex flex-col gap-0.5 mt-1">
        <AliceSidebarItem
          v-for="item in group"
          :key="item.id"
          :label="item.label"
          :active="activeIndex === item.id"
          :class="{ 'my-active-item': activeIndex === item.id }"
          :expanded="true"
          is-button
          @click="activeIndex = item.id"
        />
      </div>
    </div>
  </AliceSearchList>
</template>`
  },
  showcaseSections: [
    {
      title: 'Ejemplo de Search List',
      wrapInCard: false,
      items: [
        {
          label: 'Panel de Navegación',
          props: {
            title: 'Componentes',
            searchPlaceholder: 'Buscar componente...',
          },
        },
      ],
    },
  ],
}
