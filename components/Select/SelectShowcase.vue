<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSelect, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceSelect
      v-bind="stateProps"
      :model-value="stateProps.modelValue ?? null"
      :options="stateProps.options || []"
    />
  </AliceFlex>
</template>