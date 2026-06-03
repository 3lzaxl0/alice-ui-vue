<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import { AliceTable, type Column } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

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
  { id: 6, codigo: 'TE-004', nombre: 'Mouse Logitech MX Master 3S', categoria: 'Tecnología', precio: 99.99, estado: 'Activo', stock: 30 }
])

const selectedItems = ref<Item[]>([])
</script>

<template>
  <div class="w-full flex flex-col overflow-hidden" :class="[stateProps.mode === 'auto' ? 'h-[400px]' : 'h-auto']">
    <AliceTable
      v-bind="stateProps"
      :columns="columns"
      :data="items"
      v-model:selected="selectedItems"
      table-id="showcase-table"
    />
  </div>
</template>
