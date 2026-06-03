<script setup lang="ts">
import { AliceSwitch } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceSwitch v-bind="stateProps" :label="slotContent || label" />
</template>