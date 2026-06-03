<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSignature, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceSignature
      v-bind="stateProps"
      class="max-w-md w-full"
    />
  </AliceFlex>
</template>
