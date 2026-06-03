<script setup lang="ts">
import { AliceRadio } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceRadio v-bind="stateProps" :label="slotContent || label" />
</template>