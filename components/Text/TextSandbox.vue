<script setup lang="ts">
import { AliceText } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceText v-bind="demoState">
    {{ demoState.slotContent ?? 'Texto interactivo editable.' }}
  </AliceText>
</template>