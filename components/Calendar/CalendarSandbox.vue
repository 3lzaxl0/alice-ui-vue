<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceCalendar, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceCalendar
      v-bind="demoState"
      :model-value="demoState.modelValue ?? null"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>