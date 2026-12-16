<script setup lang="ts" generic="T">
import AliceView from '../../components/View/View.vue'
import AliceFilterPanel from '../../components/FilterPanel/FilterPanel.vue'
import AliceTable, { type Column } from '../../components/Table/Table.vue'

defineOptions({
  name: 'AliceListView',
})

withDefaults(
  defineProps<{
    /** Identificador único para la persistencia de la tabla */
    tableId: string
    /** Configuración de columnas para la tabla */
    columns: Column<T>[]
    /** Datos para mostrar en la tabla */
    data: T[]
    /** Estado de carga global de la vista */
    loading?: boolean
    /** Tipo de selección (none, single, multiple) */
    selectionType?: 'none' | 'single' | 'multiple'
    /** Elementos seleccionados (v-model:selected) */
    selected?: T[]
    /** Si la tabla debe calcular su propia altura (auto) o usar altura de contenido (fixed) */
    tableMode?: 'auto' | 'fixed'
    /** Muestra bordes divisorios verticales entre las columnas */
    showDividers?: boolean
    /** Propiedad de los registros por la cual agrupar filas bajo encabezados de sección */
    groupBy?: string
    /** Permite colapsar/expandir las secciones agrupadas por fila */
    collapsibleGroups?: boolean
    /** Habilita salto de línea multilínea en las celdas manteniendo alto fijo para scroll virtual */
    wrap?: boolean
    /** Altura de cada fila en píxeles (opcional; si se omite usa 40px o 56px con wrap) */
    rowHeight?: number
  }>(),
  {
    loading: false,
    selectionType: 'none',
    selected: () => [] as T[],
    tableMode: 'auto',
    showDividers: false,
    collapsibleGroups: true,
    wrap: false,
    rowHeight: undefined,
  }
)

const emit = defineEmits<{
  (e: 'filter'): void
  (e: 'update:selected', value: T[]): void
}>()

function handleFilter() {
  emit('filter')
}
</script>

<template>
  <AliceView
    :loading="loading"
    padding="0"
    :height="tableMode === 'auto' ? 'full' : 'auto'"
    :scrollable="tableMode !== 'auto'"
    class="flex-1 min-h-0"
  >
    <!-- Panel de Filtros Automatizado -->
    <AliceFilterPanel v-if="$slots.filters" @filter="handleFilter">
      <slot name="filters" />
    </AliceFilterPanel>

    <!-- Tabla Principal Integrada en el Layout -->
    <AliceTable
      :table-id="tableId"
      :columns="columns"
      :data="data"
      :mode="tableMode"
      :selection-type="selectionType"
      :selected="selected"
      :show-dividers="showDividers"
      :group-by="groupBy"
      :collapsible-groups="collapsibleGroups"
      :wrap="wrap"
      :row-height="rowHeight"
      @update:selected="emit('update:selected', $event)"
    >
      <!-- Reenvío de slots específicos de AliceTable para acciones -->
      <template v-if="$slots['table-actions']" #toolbar-actions="slotProps">
        <slot name="table-actions" v-bind="slotProps" />
      </template>

      <template v-if="$slots['selection-actions']" #selection-actions="slotProps">
        <slot name="selection-actions" v-bind="slotProps" />
      </template>

      <!-- Reenvío dinámico de slots para columnas personalizadas -->
      <template v-for="(_, name) in $slots" v-slot:[name]="slotProps">
        <slot :name="name" v-bind="slotProps" />
      </template>
    </AliceTable>
  </AliceView>
</template>
