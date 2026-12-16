import type { ComponentDoc } from '../../types'

export const listViewMeta: ComponentDoc = {
  name: 'AliceListView',
  description: 'Diseño estructural preconfigurado para listados de datos. Integra de forma automática un panel de filtros extensible, una barra de herramientas de tabla y la potente tabla interactiva de Alice UI, facilitando el desarrollo rápido de páginas CRUD o de consulta.',
  category: 'Layout',
  props: [
    { name: 'tableId', type: 'string', default: '—', description: 'Identificador único para persistir el estado de la tabla (ancho, visibilidad y orden de columnas) en LocalStorage. Requerido.' },
    { name: 'columns', type: 'Column<T>[]', default: '[]', description: 'Configuración de columnas para la tabla.' },
    { name: 'data', type: 'T[]', default: '[]', description: 'Datos para mostrar en la tabla.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Indica si la vista completa o el origen de datos se encuentra en estado de carga.' },
    { name: 'selectionType', type: 'none | single | multiple', default: 'none', description: 'Modalidad de selección de registros en la tabla.' },
    { name: 'selected', type: 'T[]', default: '[]', description: 'Elementos seleccionados. Soporta v-model:selected.' },
    { name: 'tableMode', type: 'auto | fixed', default: 'auto', description: 'Modalidad de altura de la tabla: auto (calculada adaptativa) o fixed (ajustada al contenido).' },
    { name: 'showDividers', type: 'boolean', default: 'false', description: 'Muestra bordes divisorios verticales entre las columnas de la tabla.' },
    { name: 'groupBy', type: 'keyof T | string', default: 'undefined', description: 'Propiedad del registro por la cual agrupar filas en secciones dentro de la tabla.' },
    { name: 'collapsibleGroups', type: 'boolean', default: 'true', description: 'Permite colapsar o expandir los grupos de filas.' },
    { name: 'wrap', type: 'boolean', default: 'false', description: 'Habilita salto de línea multilínea en las celdas manteniendo alto fijo para scroll virtual.' },
    { name: 'rowHeight', type: 'number', default: 'undefined', description: 'Altura de cada fila en píxeles (si se omite, hereda 40px o 56px cuando hay columnas con wrap).' },
  ],
  slots: [
    {
      name: '#table-actions',
      state: 'Toolbar en reposo',
      scope: '{ isMobile: boolean }',
      description: 'Acciones globales en el toolbar de la tabla cuando no hay registros seleccionados. Equivale a #toolbar-actions en AliceTable.',
    },
    {
      name: '#selection-actions',
      state: 'Toolbar con selección',
      scope: '{ selected: T[] }',
      description: 'Acciones contextuales/masivas en el toolbar al seleccionar uno o más registros. Requiere selectionType="single" o "multiple".',
    },
    {
      name: '#filters',
      state: 'Panel de filtros',
      scope: '—',
      description: 'Campos de filtrado (AliceInput, AliceSelect, etc.) renderizados dentro de AliceFilterPanel sobre la tabla.',
    },
    {
      name: '#cell-[key]',
      state: 'Celda de columna',
      scope: '{ item: T, value: unknown }',
      description: 'Personaliza el contenido de una columna específica reemplazando [key] por la propiedad key definida en Column<T>.',
    },
  ],
  demoOptions: [
    { key: 'tableId', label: 'ID de Tabla', type: 'text', value: 'list-view-demo' },
    { key: 'loading', label: 'Cargando', type: 'boolean', value: false },
    { key: 'selectionType', label: 'Modo Selección', type: 'select', options: ['none', 'single', 'multiple'], value: 'multiple' },
    { key: 'tableMode', label: 'Modo Altura Tabla', type: 'select', options: ['auto', 'fixed'], value: 'auto' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    table-id="${opts.tableId || 'proyectos-list'}"`)
    attrs.push(`    :columns="columns"`)
    attrs.push(`    :data="items"`)
    if (opts.loading === true) attrs.push(`    :loading="true"`)
    if (opts.selectionType && opts.selectionType !== 'none') attrs.push(`    selection-type="${opts.selectionType}"`)
    if (opts.tableMode && opts.tableMode !== 'auto') attrs.push(`    table-mode="${opts.tableMode}"`)

    const attrsStr = '\n' + attrs.join('\n') + '\n  '
    const hasSelection = opts.selectionType && opts.selectionType !== 'none'
    const iconImports = hasSelection ? 'Plus, Trash2' : 'Plus'
    const selectionSlotBlock = hasSelection
      ? `

    <!-- Acciones del toolbar al seleccionar registros -->
    <template #selection-actions="{ selected }">
      <AliceButton size="sm" variant="error" design="ghost" :icon="Trash2">
        Eliminar ({{ selected.length }})
      </AliceButton>
    </template>`
      : ''

    return `<script setup lang="ts">
import { ref } from 'vue'
import { ${iconImports} } from 'lucide-vue-next'
import { AliceListView, AliceButton, AliceInput, AliceSelect, type Column } from '@shared/alice-ui'

interface Item {
  id: number
  codigo: string
  nombre: string
  categoria: string
  precio: number
}

const columns: Column<Item>[] = [
  { key: 'codigo', header: 'Código', width: '100px', minWidth: '100px', align: 'center' },
  { key: 'nombre', header: 'Nombre', minWidth: '200px' },
  { key: 'categoria', header: 'Categoría', width: '150px', minWidth: '150px' },
  { key: 'precio', header: 'Precio', width: '120px', minWidth: '120px', type: 'currency', align: 'right' }
]

const items = ref<Item[]>([
  { id: 1, codigo: 'PROD-01', nombre: 'Laptop Gamer', categoria: 'Tecnología', precio: 1200 },
  { id: 2, codigo: 'PROD-02', nombre: 'Silla Ergonómica', categoria: 'Oficina', precio: 250 },
  { id: 3, codigo: 'PROD-03', nombre: 'Monitor 4K', categoria: 'Tecnología', precio: 450 }
])

const filterText = ref('')
const filterCategory = ref('')
const selectedItems = ref<Item[]>([])

const categoryOptions = [
  { label: 'Tecnología', value: 'tech' },
  { label: 'Oficina', value: 'office' }
]

function onFilter() {
  console.log('Filtros aplicados:', filterText.value)
}
</script>

<template>
  <AliceListView${attrsStr}    v-model:selected="selectedItems"
    @filter="onFilter"
  >
    <!-- Slot de Filtros -->
    <template #filters>
      <AliceInput
        id="list-search-input"
        label="Código / Nombre"
        placeholder="Buscar..."
        v-model="filterText"
      />
      <AliceSelect
        id="list-category-select"
        label="Categoría"
        placeholder="Todas"
        :options="categoryOptions"
        v-model="filterCategory"
      />
    </template>

    <!-- Acciones del toolbar en reposo (en ListView se llama #table-actions) -->
    <template #table-actions="{ isMobile }">
      <AliceButton :size="isMobile ? 'md' : 'sm'" variant="primary" :icon="Plus">
        Nuevo
      </AliceButton>
    </template>${selectionSlotBlock}
  </AliceListView>
</template>`
  },
  showcaseSections: [
    {
      title: 'Ejemplos de Vista de Listado',
      wrapInCard: false,
      items: [
        {
          label: 'Listado Estándar con Selección y Acciones de Toolbar',
          props: {
            tableId: 'showcase-list-std',
            loading: false,
            selectionType: 'multiple',
            tableMode: 'auto'
          }
        }
      ]
    }
  ]
}
