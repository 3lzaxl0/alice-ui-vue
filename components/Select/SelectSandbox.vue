<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSelect, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceSelect
      v-bind="demoState"
      :model-value="demoState.modelValue ?? null"
      :options="[
        { label: 'Perú', value: 'pe' },
        { label: 'México', value: 'mx' },
        { label: 'Colombia', value: 'co' },
        { label: 'Chile', value: 'cl' },
        { label: 'Estados Unidos', value: 'us' }
      ]"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>