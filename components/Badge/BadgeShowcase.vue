<script setup lang="ts">
import { AliceBadge } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceBadge v-bind="stateProps" :label="slotContent || (stateProps.label as string) || label || ''" />
</template>