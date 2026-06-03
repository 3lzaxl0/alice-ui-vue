<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSteps, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()

const testSteps = [
  { label: 'Carrito', description: 'Revisión de productos' },
  { label: 'Envío', description: 'Dirección de entrega' },
  { label: 'Pago', description: 'Método de pago' },
  { label: 'Fin', description: 'Compra exitosa' }
]
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceSteps
      :steps="testSteps"
      :model-value="Number(demoState.modelValue ?? 1)"
      :variant="demoState.variant"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
      class="max-w-2xl w-full"
    />
  </AliceFlex>
</template>
