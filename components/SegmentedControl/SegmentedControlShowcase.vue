<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSegmentedControl, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceSegmentedControl
      v-bind="stateProps"
      :model-value="stateProps.modelValue ?? 'details'"
      :options="stateProps.options || []"
    />
  </AliceFlex>
</template>
