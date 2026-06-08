<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceContainer, AliceButton, AliceFlex, addAliceToast } from '@shared/alice-ui'

const props = defineProps<{ demoState: Record<string, any> }>()

function triggerToast() {
  addAliceToast({
    title: props.demoState.title || undefined,
    message: props.demoState.message || 'Mensaje de prueba para el toast.',
    type: props.demoState.type || 'info',
    duration: props.demoState.duration ? Number(props.demoState.duration) : 5000,
  })
}
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex align="center" justify="center" class="h-40 w-full">
      <AliceButton variant="primary" @click="triggerToast">
        Lanzar Notificación (Toast)
      </AliceButton>
    </AliceFlex>
  </AliceContainer>
</template>
