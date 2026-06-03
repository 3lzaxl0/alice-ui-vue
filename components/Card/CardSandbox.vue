<script setup lang="ts">
import { AliceCard, AliceText, AliceButton } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceCard v-bind="demoState">
    <template v-if="demoState.hasFooter" #footer>
      <AliceButton variant="primary" size="sm">Aceptar</AliceButton>
    </template>
    <AliceText variant="body" color="default">
      {{ demoState.slotContent ?? 'Este es el cuerpo o contenido principal de la tarjeta.' }}
    </AliceText>
  </AliceCard>
</template>