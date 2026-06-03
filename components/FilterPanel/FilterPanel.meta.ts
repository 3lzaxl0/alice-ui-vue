import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const filterPanelMeta: ComponentDoc = {
  name: 'AliceFilterPanel',
  description: 'Un panel contenedor auto-adaptativo diseñado para agrupar filtros de búsqueda de datos (ej. Inputs, Selects). Provee alineaciones responsive, un botón de acción "Filtrar" integrado y un sistema de validación por inyección para interceptar y validar que los filtros obligatorios estén completos antes de emitir la búsqueda.',
  category: 'Layout',
  props: [
    { name: 'gap', type: 'number', default: '5', description: 'Espaciado general (gap) entre el área de filtros y el botón de acción en múltiplos de 0.25rem.' },
    { name: 'filterGap', type: 'number', default: '4', description: 'Espaciado interno (gap) entre las columnas del grid de filtros en múltiplos de 0.25rem.' },
    { name: 'minChildWidth', type: 'string', default: '"200px"', description: 'Ancho mínimo responsivo para cada filtro en el grid de auto-rellenado.' },
    { name: 'maxChildWidth', type: 'string', default: '"250px"', description: 'Ancho máximo estricto para cada filtro hijo en pantallas grandes.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Muestra un estado de carga en el botón de acción y deshabilita clics.' }
  ],
  demoOptions: [
    { key: 'gap', label: 'Espaciado General (Gap)', type: 'select', options: ['2', '4', '5', '6', '8'], value: '5' },
    { key: 'filterGap', label: 'Espaciado Filtros (FilterGap)', type: 'select', options: ['2', '3', '4', '6', '8'], value: '4' },
    { key: 'minChildWidth', label: 'Ancho Mínimo de Filtro', type: 'select', options: ['150px', '200px', '250px'], value: '200px' },
    { key: 'maxChildWidth', label: 'Ancho Máximo de Filtro', type: 'select', options: ['200px', '250px', '300px'], value: '250px' },
    { key: 'loading', label: 'Cargando Filtro', type: 'boolean', value: false }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (Number(opts.gap) !== 5) attrs.push(`    :gap="${opts.gap}"`)
    if (Number(opts.filterGap) !== 4) attrs.push(`    :filter-gap="${opts.filterGap}"`)
    if (opts.minChildWidth && opts.minChildWidth !== '200px') attrs.push(`    min-child-width="${opts.minChildWidth}"`)
    if (opts.maxChildWidth && opts.maxChildWidth !== '250px') attrs.push(`    max-child-width="${opts.maxChildWidth}"`)
    if (opts.loading) attrs.push(`    :loading="true"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceFilterPanel, AliceInput, AliceSelect, AliceDatePicker, addAliceToast } from '@shared/alice-ui'

const filterText = ref('')
const filterCategory = ref('')
const filterDate = ref('')
const categoryOptions = [
  { label: 'Tecnología', value: 'tech' },
  { label: 'Servicios', value: 'services' },
  { label: 'Inventario', value: 'inventory' }
]

function onFilter() {
  addAliceToast({
    title: 'Búsqueda ejecutada',
    message: \`Filtros: "\${filterText.value || 'ninguno'}", "\${filterCategory.value || 'ninguno'}", "\${filterDate.value || 'ninguno'}"\`,
    type: 'success'
  })
}</script>

<template>
  <AliceFilterPanel${attrsStr}    @filter="onFilter"
  >
    <AliceInput
      id="search-filter-input"
      label="Código de Proyecto"
      placeholder="Ej: ABA-2026"
      v-model="filterText"
      :required="true"
    />
    <AliceSelect
      id="category-filter-select"
      label="Categoría"
      placeholder="Seleccione..."
      :options="categoryOptions"
      v-model="filterCategory"
    />
    <AliceDatePicker
      id="date-filter-picker"
      label="Fecha Inicio"
      placeholder="Seleccione fecha"
      v-model="filterDate"
    />
  </AliceFilterPanel>
</template>`
  },
  showcaseSections: [
    {
      title: 'Ejemplos de Configuración de Filtros',
      wrapInCard: true,
      items: [
        {
          label: 'Panel de Filtros Estándar (Input + Select)',
          props: {
            gap: 5,
            filterGap: 4,
            minChildWidth: '200px',
            maxChildWidth: '250px',
            loading: false
          }
        },
        {
          label: 'Panel de Filtros en Estado de Carga (Loading)',
          props: {
            gap: 5,
            filterGap: 4,
            minChildWidth: '200px',
            maxChildWidth: '250px',
            loading: true
          }
        }
      ]
    }
  ]
}
