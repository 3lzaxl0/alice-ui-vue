<script setup lang="ts">
import { ref } from 'vue'
import { Plus, Trash2 } from 'lucide-vue-next'
import { AliceListView, AliceButton, AliceBadge, AliceFlex, AliceText, AliceInput, AliceSelect, addAliceToast, type Column } from '@shared/alice-ui'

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
  addAliceToast({
    title: 'Filtros aplicados',
    message: `Filtrando por: "${filterText.value || 'Todo'}"`,
    type: 'success'
  })
}

function notifySlot(slotName: string, message: string) {
  addAliceToast({
    title: `Slot ${slotName}`,
    message,
    type: 'info',
  })
}
</script>

<template>
  <div class="w-full h-[470px] flex flex-col gap-2">
    <AliceFlex justify="end" align="center" :wrap="true" gap="xs">
      <AliceText variant="caption" color="muted">Reposo:</AliceText>
      <AliceBadge label="#table-actions" variant="primary" type="soft" />
      <AliceText variant="caption" color="muted">· Selección:</AliceText>
      <AliceBadge label="#selection-actions" variant="warning" type="soft" />
    </AliceFlex>

    <AliceListView
      :table-id="typeof stateProps.tableId === 'string' ? stateProps.tableId : 'list-view-showcase'"
      :columns="columns"
      :data="items"
      :loading="stateProps.loading === true"
      :selection-type="stateProps.selectionType === 'single' || stateProps.selectionType === 'multiple' ? stateProps.selectionType : 'none'"
      :table-mode="stateProps.tableMode === 'fixed' ? 'fixed' : 'auto'"
      v-model:selected="selectedItems"
      @filter="onFilter"
    >
      <template #filters>
        <AliceInput
          id="showcase-list-search"
          label="Código / Nombre"
          placeholder="Buscar..."
          v-model="filterText"
        />
        <AliceSelect
          id="showcase-list-category"
          label="Categoría"
          placeholder="Todas"
          :options="categoryOptions"
          v-model="filterCategory"
        />
      </template>

      <template #table-actions="{ isMobile }">
        <AliceButton
          :size="isMobile ? 'md' : 'sm'"
          variant="primary"
          :icon="Plus"
          title="Slot #table-actions (toolbar en reposo en AliceListView)"
          @click="notifySlot('#table-actions', 'Acción global del toolbar en reposo dentro de AliceListView.')"
        >
          Nuevo (#table-actions)
        </AliceButton>
      </template>

      <template #selection-actions="{ selected }">
        <AliceButton
          size="sm"
          variant="error"
          design="ghost"
          :icon="Trash2"
          title="Slot #selection-actions (toolbar al seleccionar registros)"
          @click="notifySlot('#selection-actions', `${selected.length} registro(s) seleccionado(s).`)"
        >
          Eliminar ({{ selected.length }}) · #selection-actions
        </AliceButton>
      </template>
    </AliceListView>
  </div>
</template>
