<script setup lang="ts">
import { AliceText } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceText v-bind="stateProps">
    {{ slotContent || 'Texto en este estado.' }}
  </AliceText>
</template>