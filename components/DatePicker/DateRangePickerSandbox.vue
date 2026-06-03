<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceDateRangePicker, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceDateRangePicker
      v-bind="demoState"
      id="sandbox-daterangepicker"
      :model-value="demoState.modelValue ?? null"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>