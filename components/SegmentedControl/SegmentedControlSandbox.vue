<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSegmentedControl, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceSegmentedControl
      v-bind="demoState"
      :model-value="demoState.modelValue ?? 'details'"
      :options="[
        { label: 'Detalles', value: 'details' },
        { label: 'Actividad', value: 'activity' },
        { label: 'Ajustes', value: 'settings' }
      ]"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>
