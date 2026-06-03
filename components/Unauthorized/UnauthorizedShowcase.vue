<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceUnauthorized } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>

<template>
  <div class="w-full">
    <AliceUnauthorized v-bind="stateProps" />
  </div>
</template>
