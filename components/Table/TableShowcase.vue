<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { computed, ref } from 'vue'
import { Plus, Pencil, Trash2 } from 'lucide-vue-next'
import { AliceTable, AliceButton, AliceBadge, AliceFlex, AliceText, addAliceToast, type Column } from '@shared/alice-ui'

const props = defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

interface Item {
  id: number
  codigo: string
  nombre: string
  categoria: string
  precio: number
  estado: string
  stock: number
  observacion: string
}

const columns = computed<Column<Item>[]>(() => {
  const grouped = Boolean(props.stateProps.useGroupedHeaders)
  return [
    {
      key: 'codigo',
      header: 'Código',
      width: '110px',
      minWidth: '110px',
      align: 'center',
      sortable: true,
      frozen: grouped,
      ...(grouped ? { group: 'Identificación' } : {}),
    },
    {
      key: 'nombre',
      header: 'Nombre del Producto',
      minWidth: '210px',
      sortable: true,
      ...(grouped ? { group: 'Identificación' } : {}),
    },
    {
      key: 'categoria',
      header: 'Categoría',
      width: '140px',
      minWidth: '140px',
      type: 'select',
      filterable: true,
    },
    {
      key: 'stock',
      header: 'Stock',
      width: '100px',
      minWidth: '100px',
      type: 'number',
      align: 'right',
      footer: 'sum',
      ...(grouped ? { group: 'Inventario y Costo' } : {}),
    },
    {
      key: 'precio',
      header: 'Precio Unit.',
      width: '130px',
      minWidth: '130px',
      type: 'currency',
      align: 'right',
      footer: 'avg',
      ...(grouped ? { group: 'Inventario y Costo' } : {}),
    },
    {
      key: 'observacion',
      header: 'Observación',
      minWidth: '220px',
      wrap: Boolean(props.stateProps.wrap),
    },
    {
      key: 'estado',
      header: 'Estado',
      width: '130px',
      minWidth: '130px',
      type: 'select',
      variantMap: { Activo: 'success', Descontinuado: 'error', 'Bajo Stock': 'warning' },
    },
  ]
})

const items = ref<Item[]>([
  {
    id: 1,
    codigo: 'TE-001',
    nombre: 'Laptop Asus ROG Strix',
    categoria: 'Tecnología',
    precio: 1549.99,
    estado: 'Activo',
    stock: 15,
    observacion: 'Equipo asignado con garantía extendida y configuración corporativa lista.',
  },
  {
    id: 2,
    codigo: 'TE-002',
    nombre: 'Monitor LG UltraGear 27"',
    categoria: 'Tecnología',
    precio: 320.5,
    estado: 'Activo',
    stock: 45,
    observacion: 'Panel IPS 144Hz calibrado para estaciones de diseño y control.',
  },
  {
    id: 3,
    codigo: 'OF-051',
    nombre: 'Escritorio Elevable Eléctrico',
    categoria: 'Oficina',
    precio: 450.0,
    estado: 'Bajo Stock',
    stock: 8,
    observacion: 'Requiere reposición en almacén central antes del cierre de mes.',
  },
  {
    id: 4,
    codigo: 'OF-052',
    nombre: 'Silla Ergonómica Pro',
    categoria: 'Oficina',
    precio: 229.0,
    estado: 'Activo',
    stock: 22,
    observacion: 'Soporte lumbar regulable y malla respirable para jornadas prolongadas.',
  },
  {
    id: 5,
    codigo: 'TE-003',
    nombre: 'Teclado Mecánico Corsair',
    categoria: 'Tecnología',
    precio: 120.0,
    estado: 'Descontinuado',
    stock: 0,
    observacion: 'Reemplazado por nuevo modelo silencioso de perfil bajo.',
  },
  {
    id: 6,
    codigo: 'TE-004',
    nombre: 'Mouse Logitech MX Master 3S',
    categoria: 'Tecnología',
    precio: 99.99,
    estado: 'Activo',
    stock: 30,
    observacion: 'Compatible con conectividad multidispositivo Bluetooth y Bolt.',
  },
])

const selectedItems = ref<Item[]>([])

const tableBindProps = computed(() => {
  const rest = { ...props.stateProps }
  delete rest.useGroupedHeaders
  return rest
})

const hasSelectionEnabled = computed(
  () => props.stateProps.selectionType && props.stateProps.selectionType !== 'none',
)

function notifySlot(slotName: string, detail: string) {
  addAliceToast({
    title: `Slot ${slotName}`,
    message: detail,
    type: 'info',
  })
}
</script>

<template>
  <div class="w-full flex flex-col gap-2 overflow-hidden" :class="[stateProps.mode === 'auto' ? 'h-100' : 'h-auto']">
    <AliceFlex v-if="label" justify="between" align="center" :wrap="true" gap="sm">
      <AliceText variant="subtitle" weight="semibold">
        {{ label }}
      </AliceText>
      <AliceFlex align="center" :wrap="true" gap="xs">
        <AliceText variant="caption" color="muted">Toolbar en reposo:</AliceText>
        <AliceBadge label="#toolbar-actions" variant="primary" type="soft" />
        <template v-if="hasSelectionEnabled">
          <AliceText variant="caption" color="muted">· Al seleccionar:</AliceText>
          <AliceBadge label="#selection-actions" variant="warning" type="soft" />
        </template>
      </AliceFlex>
    </AliceFlex>

    <AliceTable
      v-bind="tableBindProps"
      :columns="columns"
      :data="items"
      v-model:selected="selectedItems"
      :table-id="stateProps.tableId || 'showcase-table'"
    >
      <template #toolbar-actions="{ isMobile }">
        <AliceButton
          :size="isMobile ? 'md' : 'sm'"
          variant="primary"
          :icon="Plus"
          title="Renderizado mediante el slot #toolbar-actions (toolbar en reposo)"
          @click="notifySlot('#toolbar-actions', 'Acción global en el toolbar en reposo (sin registros seleccionados).')"
        >
          Nuevo (#toolbar-actions)
        </AliceButton>
      </template>

      <template v-if="hasSelectionEnabled" #selection-actions="{ selected }">
        <AliceButton
          size="sm"
          variant="primary"
          design="ghost"
          :icon="Pencil"
          title="Renderizado mediante el slot #selection-actions (al seleccionar filas)"
          @click="notifySlot('#selection-actions', `Editar ${selected.length} registro(s) seleccionado(s).`)"
        >
          Editar (#selection-actions)
        </AliceButton>
        <AliceButton
          size="sm"
          variant="error"
          design="ghost"
          :icon="Trash2"
          title="Renderizado mediante el slot #selection-actions (al seleccionar filas)"
          @click="notifySlot('#selection-actions', `Eliminar ${selected.length} registro(s) seleccionado(s).`)"
        >
          Eliminar
        </AliceButton>
      </template>
    </AliceTable>
  </div>
</template>
