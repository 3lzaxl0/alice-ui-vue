<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceEntityCard } from '@shared/alice-ui'
import { User, ClipboardList } from 'lucide-vue-next'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

const mockMetadata = [
  { label: 'CECO', value: '10045 - Finanzas' },
  { label: 'Centro Prod.', value: 'Planta Principal' }
]

const mockInfoItems = [
  { icon: User, label: 'Responsable', value: 'Alberto Alexander' },
  { icon: ClipboardList, label: 'Tipo Trámite', value: 'Entrega de Equipos' }
]
</script>

<template>
  <AliceEntityCard
    v-bind="stateProps"
    :metadata="mockMetadata"
    :info-items="mockInfoItems"
    class="w-full sm:max-w-[320px]"
  />
</template>
