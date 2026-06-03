<script setup lang="ts">
import { AliceCheckbox } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceCheckbox v-bind="stateProps" :label="slotContent || label" />
</template>