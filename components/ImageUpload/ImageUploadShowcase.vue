<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceImageUpload, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex justify="center" align="center" class="w-full">
    <AliceImageUpload
      v-bind="stateProps"
      :model-value="stateProps.modelValue ?? ''"
    />
  </AliceFlex>
</template>
