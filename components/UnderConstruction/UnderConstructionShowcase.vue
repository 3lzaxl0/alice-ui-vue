<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceUnderConstruction, AliceButton } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>

<template>
  <div class="w-full">
    <AliceUnderConstruction v-bind="stateProps">
      <template #action>
        <AliceButton size="md" variant="primary" class="mt-6">Registrar Correo para Notificación</AliceButton>
      </template>
    </AliceUnderConstruction>
  </div>
</template>
