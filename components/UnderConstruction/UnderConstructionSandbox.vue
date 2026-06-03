<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceUnderConstruction, AliceButton } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <div class="w-full">
    <AliceUnderConstruction v-bind="demoState">
      <template #action>
        <AliceButton size="md" variant="primary" class="mt-6">Volver a Inicio</AliceButton>
      </template>
    </AliceUnderConstruction>
  </div>
</template>
