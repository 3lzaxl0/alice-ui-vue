<script setup lang="ts">
import { AliceCard } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceCard v-bind="stateProps">
    {{ slotContent || 'Contenido de ejemplo.' }}
  </AliceCard>
</template>