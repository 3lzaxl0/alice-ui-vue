<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceTooltip, AliceContainer, AliceButton, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex align="center" justify="center" class="h-40 w-full">
      <!-- Elemento disparador del Tooltip -->
      <AliceTooltip
        :content="demoState.content || 'Mensaje de ayuda'"
        :position="demoState.position || 'top'"
        :max-width="demoState.maxWidth"
      >
        <AliceButton variant="primary">
          Pasa el cursor por aquí
        </AliceButton>
      </AliceTooltip>
    </AliceFlex>
  </AliceContainer>
</template>
