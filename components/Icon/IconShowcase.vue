<script setup lang="ts">
import { AliceIcon } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, label?: string }>()
</script>

<template>
  <AliceIcon v-bind="(stateProps as any)" />
</template>
