<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSearchInput, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceSearchInput
      v-bind="demoState"
      id="sandbox-searchinput"
      :model-value="demoState.modelValue ?? null"
      :results="[
        { label: 'Alberto Aguirre', value: 1, description: 'Diseñador UI/UX' },
        { label: 'Stefany Coarita', value: 2, description: 'Desarrolladora Frontend' },
        { label: 'Monica Alejo', value: 3, description: 'Ingeniero de Software' },
        { label: 'Alice Aguirre', value: 4, description: 'Product Manager' }
      ]"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>