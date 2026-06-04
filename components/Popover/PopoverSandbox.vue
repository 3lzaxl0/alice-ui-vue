<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AlicePopover, AliceContainer, AliceButton, AliceFlex, AliceText, AliceDivider } from '@shared/alice-ui'
import { ChevronDown } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex align="center" justify="center" class="h-48 w-full">
      <AlicePopover
        :placement="demoState.placement || 'bottom-right'"
        :close-on-click="demoState.closeOnClick ?? true"
        :mobile-fullscreen="demoState.mobileFullscreen ?? false"
        :offset="Number(demoState.offset || 8)"
      >
        <!-- Disparador -->
        <template #trigger>
          <AliceButton variant="primary" :icon="ChevronDown" icon-position="right">
            Menú de Usuario
          </AliceButton>
        </template>

        <!-- Contenido de la Burbuja -->
        <div class="p-4 w-56 flex flex-col gap-2">
          <AliceText variant="subtitle" weight="bold">Mi Cuenta</AliceText>
          <AliceText variant="caption" color="muted">admin@paramonga.com.pe</AliceText>
          <AliceDivider class="my-1" />
          <AliceButton size="sm" design="outline" class="w-full justify-start!">
            Mi Perfil
          </AliceButton>
          <AliceButton size="sm" design="outline" class="w-full justify-start!">
            Configuración
          </AliceButton>
          <AliceDivider class="my-1" />
          <AliceButton size="sm" variant="error" design="outline" class="w-full justify-start!">
            Cerrar Sesión
          </AliceButton>
        </div>
      </AlicePopover>
    </AliceFlex>
  </AliceContainer>
</template>
