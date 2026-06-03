<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceDataList } from '@shared/alice-ui'
import { Tag, Calendar, User, DollarSign, CheckCircle } from 'lucide-vue-next'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

const mockItems = [
  { label: 'Categoría', value: 'Desarrollo de Software', icon: Tag },
  { label: 'Fecha Límite', value: '30 de Junio, 2026', icon: Calendar },
  { label: 'Asignado a', value: 'Ing. Carlos Mendoza', icon: User },
  { label: 'Costo Total', value: '$8,400.00 COP', icon: DollarSign, highlight: true },
  { label: 'Estado', value: 'En Progreso', icon: CheckCircle }
]
</script>

<template>
  <div class="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-150 dark:border-white/10 p-4 rounded-alice-lg shadow-sm">
    <AliceDataList
      v-bind="stateProps"
      :items="mockItems"
    />
  </div>
</template>
