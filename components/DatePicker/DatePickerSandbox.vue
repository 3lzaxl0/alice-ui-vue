<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceDatePicker, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceDatePicker
      v-bind="demoState"
      id="sandbox-datepicker"
      :model-value="demoState.modelValue ?? null"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>