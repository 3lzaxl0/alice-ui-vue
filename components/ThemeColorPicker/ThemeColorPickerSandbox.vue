<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceThemeColorPicker, AliceContainer, AliceFlex, AliceText } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex direction="col" gap="md" align="center" justify="center">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="h3" weight="bold" align="center">Personalizador de Color de Tema</AliceText>
        <AliceText variant="body" color="muted" align="center">
          Haz clic en el botón de abajo para cambiar de forma reactiva el color de acento de la aplicación.
        </AliceText>
      </AliceFlex>

      <AliceThemeColorPicker
        :variant="demoState.variant"
        :expanded="demoState.expanded"
      />
    </AliceFlex>
  </AliceContainer>
</template>
