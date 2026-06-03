<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSteps, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceSteps
      v-bind="stateProps"
      :steps="stateProps.steps || []"
      :model-value="Number(stateProps.modelValue ?? 0)"
      class="max-w-2xl w-full"
    />
  </AliceFlex>
</template>
