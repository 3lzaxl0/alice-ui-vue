<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceEntityCard, AliceFlex } from '@shared/alice-ui'
import { User, ClipboardList } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()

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
  <AliceFlex :expanded="true" justify="center" class="w-full">
    <AliceEntityCard
      v-bind="demoState"
      :metadata="mockMetadata"
      :info-items="mockInfoItems"
      class="max-w-sm w-full"
    />
  </AliceFlex>
</template>
