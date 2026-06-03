<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import { AliceFilterPanel, AliceInput, AliceSelect, AliceDatePicker, AliceFlex, AliceText, addAliceToast } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()

const filterText = ref('')
const filterCategory = ref('')
const filterDate = ref('')

const categoryOptions = [
  { label: 'Tecnología', value: 'tech' },
  { label: 'Servicios', value: 'services' },
  { label: 'Inventario', value: 'inventory' }
]

function handleFilterTrigger() {
  addAliceToast({
    title: 'Búsqueda ejecutada',
    message: `Filtros aplicados con éxito. Texto: "${filterText.value || 'ninguno'}", Categoría: "${filterCategory.value || 'ninguno'}", Fecha: "${filterDate.value || 'ninguno'}".`,
    type: 'success'
  })
}
</script>

<template>
  <AliceFlex direction="col" gap="md" :expanded="true" class="w-full">
    <AliceText variant="body" color="muted">
      Completa los filtros. El campo "Código de Proyecto" es obligatorio para probar la validación del panel de filtros.
    </AliceText>
    
    <AliceFilterPanel
      v-bind="demoState"
      :gap="Number(demoState.gap ?? 5)"
      :filter-gap="Number(demoState.filterGap ?? 4)"
      @filter="handleFilterTrigger"
    >
      <AliceInput
        id="sandbox-filter-text"
        label="Código de Proyecto"
        placeholder="Ej: ABA-2026"
        v-model="filterText"
        :required="true"
      />
      
      <AliceSelect
        id="sandbox-filter-select"
        label="Categoría"
        placeholder="Seleccione..."
        :options="categoryOptions"
        v-model="filterCategory"
      />

      <AliceDatePicker
        id="sandbox-filter-date"
        label="Fecha Inicio"
        placeholder="Seleccione fecha"
        v-model="filterDate"
      />
    </AliceFilterPanel>
  </AliceFlex>
</template>
