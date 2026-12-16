import type { ComponentDoc } from '../../types'

export const tableMeta: ComponentDoc = {
  name: 'AliceTable',
  description: 'Una tabla premium de alto rendimiento con soporte para cabeceras agrupadas (grouped headers), scroll virtual, ordenamiento, filtrado avanzado por tipo de dato, redimensionamiento y reordenamiento de columnas (drag-and-drop nativo), selección simple/múltiple por arrastre, persistencia de estados/variantes de usuario, agregación en pie de página y exportación nativa a Excel.',
  category: 'Visualización',
  props: [
    { name: 'columns', type: 'Column<T>[]', default: '[]', description: 'Definición de las columnas de la tabla (incluye soporte para agrupación superior mediante la propiedad opcional `group`).' },
    { name: 'data', type: 'T[]', default: '[]', description: 'Arreglo de objetos con los datos a renderizar.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Muestra un indicador de carga y bloquea la interacción.' },
    { name: 'mode', type: '"auto" | "fixed"', default: '"fixed"', description: 'auto = ocupa el alto completo del contenedor, fixed = adapta su altura al contenido o filas visibles.' },
    { name: 'pagination', type: 'boolean', default: 'false', description: 'Habilita la paginación del lado del cliente.' },
    { name: 'itemsPerPage', type: 'number', default: '10', description: 'Número de elementos por página cuando la paginación está activa.' },
    { name: 'rowHeight', type: 'number', default: '40', description: 'Altura de cada fila en píxeles (requerido para scroll virtual).' },
    { name: 'buffer', type: 'number', default: '6', description: 'Cantidad de filas de reserva a renderizar arriba y abajo fuera del viewport para scroll virtual fluido.' },
    { name: 'selectionType', type: '"none" | "single" | "multiple"', default: '"none"', description: 'Modo de selección de filas.' },
    { name: 'selected', type: 'T[]', default: '[]', description: 'Lista de elementos seleccionados (soportado con v-model:selected).' },
    { name: 'striped', type: 'boolean', default: 'true', description: 'Aplica fondo alterno (cebreado) a las filas de la tabla.' },
    { name: 'tableId', type: 'string', default: 'undefined', description: 'Identificador único para persistir el estado de la tabla (ancho, visibilidad y orden de columnas) en LocalStorage.' },
    { name: 'variants', type: 'TableVariant[]', default: '[]', description: 'Lista de variantes/preajustes predefinidos de columnas para la tabla.' },
    { name: 'hideVariants', type: 'boolean', default: 'false', description: 'Oculta el menú superior de gestión de variantes y personalización de columnas.' },
    { name: 'hideShadow', type: 'boolean', default: 'false', description: 'Oculta la sombra exterior del contenedor de la tabla.' },
    { name: 'showDividers', type: 'boolean', default: 'false', description: 'Muestra bordes divisorios verticales entre las columnas.' },
    { name: 'visibleRows', type: 'number', default: 'undefined', description: 'Fija el número de filas visibles estableciendo un alto estricto en el viewport.' },
    { name: 'groupBy', type: 'keyof T | string', default: 'undefined', description: 'Propiedad del registro por la cual agrupar filas bajo encabezados de sección a ancho completo (100% compatible con scroll virtual y Excel).' },
    { name: 'collapsibleGroups', type: 'boolean', default: 'true', description: 'Permite colapsar o expandir los grupos de filas al hacer clic sobre su encabezado de sección.' },
    { name: 'wrap', type: 'boolean', default: 'false', description: 'Habilita salto de línea multilínea en todas las celdas (también disponible por columna mediante `Column.wrap`), acotando las líneas con line-clamp según `rowHeight` (auto 56px) sin romper el scroll virtual.' }
  ],
  slots: [
    {
      name: '#toolbar-actions',
      state: 'Toolbar en reposo',
      scope: '{ isMobile: boolean }',
      description: 'Acciones globales que aparecen en la barra superior de la tabla cuando no hay registros seleccionados (ej. "Nuevo registro"). En móvil se agrupa automáticamente en un menú desplegable y recibe isMobile: true.',
    },
    {
      name: '#selection-actions',
      state: 'Toolbar con selección',
      scope: '{ selected: T[] }',
      description: 'Acciones contextuales/masivas que reemplazan el toolbar al seleccionar uno o más registros (ej. "Aprobar", "Eliminar"). Requiere selectionType="single" o "multiple".',
    },
    {
      name: '#cell-[key]',
      state: 'Celda de columna',
      scope: '{ item: T, value: unknown }',
      description: 'Personaliza el contenido de una columna específica reemplazando [key] por la propiedad key definida en Column<T>.',
    },
  ],
  demoOptions: [
    { key: 'loading', label: 'Cargando', type: 'boolean', value: false },
    { key: 'pagination', label: 'Paginación', type: 'boolean', value: true },
    { key: 'striped', label: 'Filas Cebreadas', type: 'boolean', value: true },
    { key: 'selectionType', label: 'Modo Selección', type: 'select', options: ['none', 'single', 'multiple'], value: 'multiple' },
    { key: 'showDividers', label: 'Líneas Divisoras', type: 'boolean', value: false },
    { key: 'mode', label: 'Modo Altura', type: 'select', options: ['fixed', 'auto'], value: 'fixed' }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.loading) attrs.push(`    :loading="true"`)
    if (opts.pagination) attrs.push(`    :pagination="true"\n    :items-per-page="5"`)
    if (!opts.striped) attrs.push(`    :striped="false"`)
    if (opts.selectionType && opts.selectionType !== 'none') attrs.push(`    selection-type="${opts.selectionType}"`)
    if (opts.showDividers) attrs.push(`    :show-dividers="true"`)
    if (opts.mode && opts.mode !== 'fixed') attrs.push(`    mode="${opts.mode}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    const hasSelection = opts.selectionType && opts.selectionType !== 'none'
    const iconImports = hasSelection ? 'Plus, Trash2' : 'Plus'
    const selectionSlotBlock = hasSelection
      ? `
    <!-- Botones del toolbar al seleccionar uno o más registros -->
    <template #selection-actions="{ selected }">
      <AliceButton size="sm" variant="error" design="ghost" :icon="Trash2">
        Eliminar ({{ selected.length }})
      </AliceButton>
    </template>`
      : ''

    return `<script setup lang="ts">
import { ref } from 'vue'
import { ${iconImports} } from 'lucide-vue-next'
import { AliceTable, AliceButton, type Column } from '@shared/alice-ui'

interface Item {
  id: number
  codigo: string
  nombre: string
  categoria: string
  precio: number
  estado: string
}

const columns: Column<Item>[] = [
  { key: 'codigo', header: 'Código', width: '100px', minWidth: '100px', align: 'center' },
  { key: 'nombre', header: 'Nombre', minWidth: '200px' },
  { key: 'categoria', header: 'Categoría', width: '150px', minWidth: '150px' },
  { key: 'precio', header: 'Precio', width: '120px', minWidth: '120px', type: 'currency', align: 'right', footer: 'sum' },
  { key: 'estado', header: 'Estado', width: '120px', minWidth: '120px', variantMap: { 'A': 'success', 'I': 'error' } }
]

const items = ref<Item[]>([
  { id: 1, codigo: 'PROD-01', nombre: 'Laptop Gamer Premium', categoria: 'Tecnología', precio: 1299.90, estado: 'A' },
  { id: 2, codigo: 'PROD-02', nombre: 'Monitor UltraWide 34"', categoria: 'Tecnología', precio: 450.00, estado: 'A' },
  { id: 3, codigo: 'PROD-03', nombre: 'Silla Ergonómica', categoria: 'Oficina', precio: 189.99, estado: 'I' }
])

const selectedItems = ref<Item[]>([])
</script>

<template>
  <AliceTable${attrsStr}    :columns="columns"
    :data="items"
    v-model:selected="selectedItems"
    table-id="demo-table"
  >
    <!-- Botones del toolbar en reposo (sin selección) -->
    <template #toolbar-actions="{ isMobile }">
      <AliceButton :size="isMobile ? 'md' : 'sm'" variant="primary" :icon="Plus">
        Nuevo
      </AliceButton>
    </template>${selectionSlotBlock}
  </AliceTable>
</template>`
  },
  showcaseSections: [
    {
      title: 'Configuraciones de Tabla',
      wrapInCard: false,
      items: [
        {
          label: 'Tabla con Características Completas',
          props: {
            tableId: 'showcase-table-full',
            pagination: true,
            itemsPerPage: 5,
            striped: true,
            selectionType: 'multiple',
            showDividers: true,
          },
        },
        {
          label: 'Cabeceras Agrupadas (Column.group) + Agrupación de Filas (groupBy) + Multilínea (wrap)',
          props: {
            tableId: 'showcase-table-grouped',
            useGroupedHeaders: true,
            groupBy: 'categoria',
            collapsibleGroups: true,
            wrap: true,
            showDividers: true,
            striped: true,
          },
        },
      ],
    },
  ],
}
