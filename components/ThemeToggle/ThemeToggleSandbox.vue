<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceThemeToggle, AliceContainer, AliceFlex, AliceText } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex direction="col" gap="md" align="center" justify="center">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="h3" weight="bold" align="center">Conmutador de Tema</AliceText>
        <AliceText variant="body" color="muted" align="center">
          Haz clic en el botón de abajo para alternar dinámicamente entre el Modo Claro y Oscuro del sistema.
        </AliceText>
      </AliceFlex>

      <AliceThemeToggle
        :variant="demoState.variant"
        :size="demoState.size"
        :expanded="demoState.expanded"
        :icon-only="demoState.iconOnly"
        :allow-system="demoState.allowSystem"
        :disabled="demoState.disabled"
      />
    </AliceFlex>
  </AliceContainer>
</template>
