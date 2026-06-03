<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceContainer, AliceText } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceContainer
    v-bind="demoState"
    :padding="demoState.padding || 'lg'"
    :radius="demoState.radius || '3xl'"
    :border-variant="demoState.borderVariant || 'default'"
    :shadow="demoState.shadow || 'sm'"
    :pattern="demoState.pattern || 'none'"
    :border-style="demoState.borderStyle || 'solid'"
    :loading="demoState.loading ?? false"
  >
    <AliceText>
      Este es el área interna del contenedor interactivo de Alice.
    </AliceText>
  </AliceContainer>
</template>
