import type { ComponentDoc } from '../../types'

export const listBrowserMeta: ComponentDoc = {
  name: 'AliceListBrowser',
  description: 'Panel explorador de listas scrollable con buscador en vivo, botón de creación e integración de estado vacío.',
  category: 'Navegación',
  props: [
    { name: 'items', type: 'T[]', default: '[]', description: 'Arreglo de elementos a listar (deben incluir id).' },
    { name: 'selectedId', type: 'number | string | null', default: 'null', description: 'ID del elemento actualmente seleccionado.' },
    { name: 'width', type: 'sm | md | lg', default: "'md'", description: 'Ancho del panel lateral explorador.' },
    { name: 'searchQuery', type: 'string', default: "''", description: 'Valor reactivo de la búsqueda v-model.' },
    { name: 'searchPlaceholder', type: 'string', default: "'Buscar...'", description: 'Texto placeholder para el campo de búsqueda.' },
    { name: 'createLabel', type: 'string', default: "'Nuevo'", description: 'Texto del botón de creación.' },
    { name: 'showCreate', type: 'boolean', default: 'true', description: 'Muestra u oculta el botón de nuevo elemento.' },
    { name: 'emptyTitle', type: 'string', default: "'Sin resultados'", description: 'Título a mostrar si no hay elementos.' },
    { name: 'emptyDescription', type: 'string', default: "'No se encontraron elementos.'", description: 'Descripción detallada para el estado vacío.' },
  ],
  demoOptions: [
    { key: 'width', label: 'Ancho (width)', type: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    { key: 'searchPlaceholder', label: 'Placeholder Búsqueda', type: 'text', value: 'Buscar ítem...' },
    { key: 'createLabel', label: 'Texto Botón Crear', type: 'text', value: 'Nuevo Ítem' },
    { key: 'showCreate', label: 'Mostrar Botón Crear', type: 'boolean', value: true },
    { key: 'emptyTitle', label: 'Título Estado Vacío', type: 'text', value: 'Sin resultados' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = [
      '    :items="items"',
      '    v-model:search-query="searchQuery"',
      '    :selected-id="selectedId"'
    ]
    if (opts.width !== 'md') attrs.push(`    width="${opts.width}"`)
    if (opts.searchPlaceholder && opts.searchPlaceholder !== 'Buscar...') attrs.push(`    search-placeholder="${opts.searchPlaceholder}"`)
    if (opts.createLabel && opts.createLabel !== 'Nuevo') attrs.push(`    create-label="${opts.createLabel}"`)
    if (opts.showCreate === false) attrs.push('    :show-create="false"')
    if (opts.emptyTitle && opts.emptyTitle !== 'Sin resultados') attrs.push(`    empty-title="${opts.emptyTitle}"`)

    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceListBrowser } from '@shared/alice-ui'

const items = ref([
  { id: '1', name: 'Elemento 1' },
  { id: '2', name: 'Elemento 2' },
])
const selectedId = ref('1')
const searchQuery = ref('')
</script>

<template>
  <AliceListBrowser
${attrs.join('\n')}
    @select="(item) => selectedId = item.id"
    @create="() => {}"
  />
</template>`
  },
  showcaseSections: [
    {
      title: 'Ancho del Contenedor (width)',
      wrapInCard: true,
      items: [
        { label: 'Small (sm: 256px)', props: { width: 'sm', items: [{ id: 1, name: 'Elemento Alpha' }, { id: 2, name: 'Elemento Beta' }], selectedId: 1 } },
        { label: 'Medium (md: 320px)', props: { width: 'md', items: [{ id: 1, name: 'Elemento Alpha' }, { id: 2, name: 'Elemento Beta' }], selectedId: 1 } },
        { label: 'Large (lg: 384px)', props: { width: 'lg', items: [{ id: 1, name: 'Elemento Alpha' }, { id: 2, name: 'Elemento Beta' }], selectedId: 1 } },
      ],
    },
    {
      title: 'Estado Vacío (sin ítems)',
      wrapInCard: true,
      items: [
        { label: 'Sin Ítems', props: { items: [], width: 'sm', emptyTitle: 'Lista vacía', emptyDescription: 'Crea tu primer elemento para comenzar.' } },
      ],
    },
  ],
}
