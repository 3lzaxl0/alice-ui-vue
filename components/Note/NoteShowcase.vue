<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceNote, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceNote
      v-bind="stateProps"
      class="max-w-md w-full"
    />
  </AliceFlex>
</template>
