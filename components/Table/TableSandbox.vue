<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import { Plus, Trash2 } from 'lucide-vue-next'
import { AliceTable, AliceButton, AliceBadge, AliceFlex, AliceText, addAliceToast, type Column } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()

interface Item {
  id: number
  codigo: string
  nombre: string
  categoria: string
  precio: number
  estado: string
  stock: number
}

const columns: Column<Item>[] = [
  { key: 'codigo', header: 'Código', width: '100px', minWidth: '100px', align: 'center', sortable: true },
  { key: 'nombre', header: 'Nombre del Producto', minWidth: '220px', sortable: true },
  { key: 'categoria', header: 'Categoría', width: '150px', minWidth: '150px', type: 'select', filterable: true },
  { key: 'stock', header: 'Stock', width: '100px', minWidth: '100px', type: 'number', align: 'right', footer: 'sum' },
  { key: 'precio', header: 'Precio Unit.', width: '130px', minWidth: '130px', type: 'currency', align: 'right', footer: 'avg' },
  { key: 'estado', header: 'Estado', width: '120px', minWidth: '120px', type: 'select', variantMap: { 'Activo': 'success', 'Descontinuado': 'error', 'Bajo Stock': 'warning' } }
]

const items = ref<Item[]>([
  { id: 1, codigo: 'TE-001', nombre: 'Laptop Asus ROG Strix', categoria: 'Tecnología', precio: 1549.99, estado: 'Activo', stock: 15 },
  { id: 2, codigo: 'TE-002', nombre: 'Monitor LG UltraGear 27"', categoria: 'Tecnología', precio: 320.50, estado: 'Activo', stock: 45 },
  { id: 3, codigo: 'OF-051', nombre: 'Escritorio Elevable Eléctrico', categoria: 'Oficina', precio: 450.00, estado: 'Activo', stock: 8 },
  { id: 4, codigo: 'OF-052', nombre: 'Silla Ergonómica Pro', categoria: 'Oficina', precio: 229.00, estado: 'Activo', stock: 22 },
  { id: 5, codigo: 'TE-003', nombre: 'Teclado Mecánico Corsair', categoria: 'Tecnología', precio: 120.00, estado: 'Descontinuado', stock: 0 },
  { id: 6, codigo: 'TE-004', nombre: 'Mouse Logitech MX Master 3S', categoria: 'Tecnología', precio: 99.99, estado: 'Activo', stock: 30 },
  { id: 7, codigo: 'OF-053', nombre: 'Archivador Metálico 3 Cajones', categoria: 'Oficina', precio: 85.00, estado: 'Bajo Stock', stock: 3 },
  { id: 8, codigo: 'TE-005', nombre: 'Auriculares Sony WH-1000XM5', categoria: 'Tecnología', precio: 349.99, estado: 'Activo', stock: 12 },
  { id: 9, codigo: 'IL-101', nombre: 'Lámpara de Escritorio LED inteligente', categoria: 'Iluminación', precio: 45.90, estado: 'Activo', stock: 50 },
  { id: 10, codigo: 'IL-102', nombre: 'Tira LED RGB 5m', categoria: 'Iluminación', precio: 25.00, estado: 'Descontinuado', stock: 0 }
])

const selectedItems = ref<Item[]>([])

function notifySlot(slotName: string, message: string) {
  addAliceToast({
    title: `Slot ${slotName}`,
    message,
    type: 'info',
  })
}
</script>

<template>
  <div class="w-full flex flex-col gap-2 overflow-hidden" :class="[demoState.mode === 'auto' ? 'h-100' : 'h-auto']">
    <AliceFlex align="center" justify="end" :wrap="true" gap="xs">
      <AliceText variant="caption" color="muted">Reposo:</AliceText>
      <AliceBadge label="#toolbar-actions" variant="primary" type="soft" />
      <template v-if="demoState.selectionType && demoState.selectionType !== 'none'">
        <AliceText variant="caption" color="muted">· Selección:</AliceText>
        <AliceBadge label="#selection-actions" variant="warning" type="soft" />
      </template>
    </AliceFlex>

    <AliceTable
      v-bind="demoState"
      :columns="columns"
      :data="items"
      v-model:selected="selectedItems"
      table-id="sandbox-table"
      :items-per-page="5"
    >
      <template #toolbar-actions="{ isMobile }">
        <AliceButton
          :size="isMobile ? 'md' : 'sm'"
          variant="primary"
          :icon="Plus"
          title="Slot #toolbar-actions (toolbar en reposo)"
          @click="notifySlot('#toolbar-actions', 'Botón inyectado en el toolbar en reposo.')"
        >
          Nuevo (#toolbar-actions)
        </AliceButton>
      </template>

      <template #selection-actions="{ selected }">
        <AliceButton
          size="sm"
          variant="error"
          design="ghost"
          :icon="Trash2"
          title="Slot #selection-actions (toolbar al seleccionar filas)"
          @click="notifySlot('#selection-actions', `${selected.length} registro(s) seleccionado(s).`)"
        >
          Eliminar ({{ selected.length }}) · #selection-actions
        </AliceButton>
      </template>
    </AliceTable>
  </div>
</template>
