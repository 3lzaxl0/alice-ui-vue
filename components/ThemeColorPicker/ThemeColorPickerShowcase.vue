<script setup lang="ts">
import { AliceFlex, AliceCard, AliceText, AliceThemeColorPicker, AliceRow, AliceCol, AliceButton, AliceBadge } from '@shared/alice-ui'
import { Check } from 'lucide-vue-next'
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Selector de Color de Tema (ThemeColorPicker)</AliceText>
        <AliceText variant="body" color="muted">
          Componente utilizado para personalizar el color primario de la aplicación de forma reactiva. Integra paletas prediseñadas y permite la entrada de valores hexadecimales personalizados.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Demostración Directa -->
    <AliceRow gap="md" collapse-at="md">
      <AliceCol :span="1">
        <AliceCard radius="xl" title="Variante Botón Autónomo" class="h-full">
          <AliceFlex direction="col" gap="sm">
            <AliceText variant="caption" color="muted">Ideal para barras de navegación o encabezados de páginas.</AliceText>
            <AliceFlex class="pt-2">
              <AliceThemeColorPicker variant="button" />
            </AliceFlex>
          </AliceFlex>
        </AliceCard>
      </AliceCol>

      <AliceCol :span="1">
        <AliceCard radius="xl" title="Simulador de Sidebar" class="h-full">
          <AliceFlex direction="col" gap="md">
            <AliceText variant="caption" color="muted">Diseñado para incrustarse y responder a la barra de menú colapsable.</AliceText>
            <AliceFlex gap="md" class="flex-wrap">
              <div class="p-2 bg-gray-50 dark:bg-slate-900/30 rounded-xl border border-gray-100 dark:border-white/5 w-[200px]">
                <AliceText variant="caption" color="muted" class="mb-2 block">Menú Expandido</AliceText>
                <AliceThemeColorPicker variant="sidebar" :expanded="true" />
              </div>
              <div class="p-2 bg-gray-50 dark:bg-slate-900/30 rounded-xl border border-gray-100 dark:border-white/5 w-[60px] flex flex-col items-center">
                <AliceText variant="caption" color="muted" class="mb-2 block text-center">Colap.</AliceText>
                <AliceThemeColorPicker variant="sidebar" :expanded="false" />
              </div>
            </AliceFlex>
          </AliceFlex>
        </AliceCard>
      </AliceCol>
    </AliceRow>

    <!-- Área de Prueba Reactiva -->
    <AliceCard radius="xl" title="Visualización de Elementos Reactivos">
      <AliceFlex direction="col" gap="md">
        <AliceText variant="body" color="muted">
          Cambia el color primario arriba y observa cómo los elementos a continuación se adaptan instantáneamente a la nueva escala cromática inyectada:
        </AliceText>

        <AliceFlex gap="md" align="center" class="flex-wrap p-4 bg-gray-50 dark:bg-slate-900/30 rounded-xl border border-gray-100 dark:border-white/5">
          <AliceButton variant="primary">Botón Primario</AliceButton>
          <AliceButton variant="primary" design="outline">Esquema Primario</AliceButton>
          <AliceButton variant="primary" design="ghost">Botón Fantasma</AliceButton>
          <AliceBadge variant="primary" label="Badge Primario" />
          
          <div class="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold text-sm">
            <Check :size="16" />
            Texto de Acrópolis Primario
          </div>
        </AliceFlex>
      </AliceFlex>
    </AliceCard>

  </AliceFlex>
</template>
