<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSignature, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceSignature
      v-bind="demoState"
      class="max-w-md w-full"
    />
  </AliceFlex>
</template>
