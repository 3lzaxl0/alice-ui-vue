<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AlicePanel, AliceText } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AlicePanel
    :title="demoState.title || 'Datos del Proyecto'"
    v-bind="demoState"
    :collapsible="demoState.collapsible ?? false"
    :default-collapsed="demoState.defaultCollapsed ?? false"
  >
    <AliceText>
      Este es el cuerpo del panel. Aquí puedes colocar inputs, tablas, listas u otros componentes.
    </AliceText>
  </AlicePanel>
</template>
