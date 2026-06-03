<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import { AliceFilterPanel, AliceInput, AliceSelect } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

const filterText = ref('')
const filterCategory = ref('')

const categoryOptions = [
  { label: 'Administrativo', value: 'admin' },
  { label: 'Operativo', value: 'ops' }
]
</script>

<template>
  <div class="w-full bg-slate-50 dark:bg-slate-900/40 p-4 rounded-alice-lg border border-gray-150 dark:border-white/5">
    <AliceFilterPanel
      v-bind="stateProps"
      @filter="() => {}"
    >
      <AliceInput
        id="showcase-filter-text"
        label="Texto de Búsqueda"
        placeholder="Buscar..."
        v-model="filterText"
      />
      
      <AliceSelect
        id="showcase-filter-select"
        label="Área"
        placeholder="Todas"
        :options="categoryOptions"
        v-model="filterCategory"
      />
    </AliceFilterPanel>
  </div>
</template>
