<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceDivider, AliceCard, AliceText, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceCard v-if="stateProps.vertical" radius="lg" shadow="none" title="Divisor Vertical">
    <AliceFlex align="center" justify="center" gap="lg" class="h-16 font-semibold">
      <AliceText variant="body" color="muted">Contenido A</AliceText>
      <AliceDivider v-bind="stateProps" />
      <AliceText variant="body" color="muted">Contenido B</AliceText>
    </AliceFlex>
  </AliceCard>
  <AliceCard v-else radius="lg" shadow="none" :title="label" class="w-full">
    <AliceDivider v-bind="stateProps" />
  </AliceCard>
</template>