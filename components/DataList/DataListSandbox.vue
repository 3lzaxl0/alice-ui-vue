<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceDataList, AliceFlex } from '@shared/alice-ui'
import { Tag, Calendar, User, DollarSign, CheckCircle } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()

const mockItems = [
  { label: 'Categoría', value: 'Soporte TI', icon: Tag },
  { label: 'Fecha Solicitud', value: '03/06/2026', icon: Calendar },
  { label: 'Responsable', value: 'María Fernanda Ruiz', icon: User },
  { label: 'Monto Estimado', value: '$1,250.00 USD', icon: DollarSign, highlight: true },
  { label: 'Estado Trámite', value: 'Aprobado y Firmado', icon: CheckCircle, highlightClass: 'text-emerald-600 dark:text-emerald-400 font-bold' }
]
</script>

<template>
  <AliceFlex :expanded="true" justify="center" class="w-full">
    <AliceDataList
      v-bind="demoState"
      :items="mockItems"
      class="w-full max-w-md bg-white dark:bg-slate-900 border border-gray-150 dark:border-white/10 p-4 rounded-alice-lg shadow-sm"
    />
  </AliceFlex>
</template>
