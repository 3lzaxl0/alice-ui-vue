<script setup lang="ts">
import { AliceDivider, AliceText, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceFlex v-if="demoState.vertical" align="center" justify="center" gap="sm" :expanded="true" class="h-24 text-sm text-slate-500">
    <span>Contenido A</span>
    <AliceDivider v-bind="demoState" />
    <span>Contenido B</span>
  </AliceFlex>
  <AliceFlex v-else direction="col" gap="md" :expanded="true" class="py-2">
    <AliceText variant="description" color="muted">Contenido Superior (Bloque A)</AliceText>
    <AliceDivider v-bind="demoState" />
    <AliceText variant="description" color="muted">Contenido Inferior (Bloque B)</AliceText>
  </AliceFlex>
</template>