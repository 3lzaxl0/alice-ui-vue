<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceDatePicker, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceDatePicker
      v-bind="stateProps"
      :model-value="stateProps.modelValue ?? null"
    />
  </AliceFlex>
</template>