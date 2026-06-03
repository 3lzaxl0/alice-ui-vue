<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceCalendar, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceCalendar
      v-bind="stateProps"
      :model-value="stateProps.modelValue ?? null"
    />
  </AliceFlex>
</template>