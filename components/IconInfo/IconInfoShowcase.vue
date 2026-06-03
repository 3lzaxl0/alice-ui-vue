<script setup lang="ts">
import { AliceIconInfo } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceIconInfo v-bind="stateProps" />
</template>