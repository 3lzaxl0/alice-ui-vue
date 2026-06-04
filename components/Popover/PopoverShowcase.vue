<script setup lang="ts">
import { AlicePopover, AliceButton, AliceFlex, AliceCard, AliceText, AliceDivider } from '@shared/alice-ui'
import { HelpCircle, User, Settings, ShieldAlert, LogOut, ChevronDown } from 'lucide-vue-next'
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Menús Flotantes (Popovers)</AliceText>
        <AliceText variant="body" color="muted">
          Los popovers son contenedores interactivos para mostrar información enriquecida, formularios o menús de acciones rápidas sin abandonar el contexto actual de la página.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Galería -->
    <AliceCard radius="xl" title="Casos de Uso Comunes">
      <AliceFlex align="center" justify="center" gap="xl" :wrap="true" class="py-12 w-full">
        
        <!-- Caso 1: Menu de Acciones -->
        <AlicePopover placement="bottom-center" :close-on-click="true">
          <template #trigger>
            <AliceButton variant="info" :icon="ChevronDown" icon-position="right">
              Ajustes
            </AliceButton>
          </template>
          <div class="p-2 w-48 flex flex-col gap-1">
            <AliceButton size="sm" design="ghost" class="w-full justify-start!">
              <template #icon><User class="w-4 h-4 mr-2" /></template>
              Perfil
            </AliceButton>
            <AliceButton size="sm" design="ghost" class="w-full justify-start!">
              <template #icon><Settings class="w-4 h-4 mr-2" /></template>
              Preferencias
            </AliceButton>
            <AliceDivider class="my-1" />
            <AliceButton size="sm" variant="error" design="ghost" class="w-full justify-start!">
              <template #icon><LogOut class="w-4 h-4 mr-2" /></template>
              Salir
            </AliceButton>
          </div>
        </AlicePopover>

        <!-- Caso 2: Contenido Enriquecido -->
        <AlicePopover placement="bottom-right" :close-on-click="false" :offset="12">
          <template #trigger>
            <AliceButton variant="warning" :icon="ChevronDown" icon-position="right">
              Alerta de Seguridad
            </AliceButton>
          </template>
          <div class="p-4 w-72 flex flex-col gap-2">
            <AliceText variant="subtitle" weight="bold" color="muted" class="flex items-center gap-2">
              <ShieldAlert class="w-5 h-5 text-amber-500" />
              Acceso Pendiente
            </AliceText>
            <AliceText variant="body" color="muted">
              Su cuenta tiene configuraciones de autenticación de dos factores pendientes por verificar.
            </AliceText>
            <AliceDivider class="my-1" />
            <AliceFlex justify="end" gap="sm">
              <AliceButton size="sm" design="outline">Posponer</AliceButton>
              <AliceButton size="sm" variant="primary">Configurar</AliceButton>
            </AliceFlex>
          </div>
        </AlicePopover>

        <!-- Caso 3: Popover de Ayuda/Glosario -->
        <AlicePopover placement="top-center" :close-on-click="false">
          <template #trigger>
            <AliceButton variant="ghost" :icon="HelpCircle" size="sm">
              Ayuda
            </AliceButton>
          </template>
          <div class="p-3 w-64">
            <AliceText variant="caption" weight="medium" class="block mb-1">¿Qué es esto?</AliceText>
            <AliceText variant="body" color="muted">
              Este popover se despliega hacia arriba (top-center) y no se cierra al hacer clic dentro, ideal para tutoriales en línea.
            </AliceText>
          </div>
        </AlicePopover>

      </AliceFlex>
    </AliceCard>

  </AliceFlex>
</template>
