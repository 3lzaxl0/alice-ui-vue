<script setup lang="ts">
import { AliceFlex, AliceCard, AliceText, AliceThemeToggle, AliceRow, AliceCol, AliceContainer } from '@shared/alice-ui'
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Conmutador de Tema (ThemeToggle)</AliceText>
        <AliceText variant="body" color="muted">
          Un componente altamente flexible y configurable para alternar entre los modos claro, oscuro y de sistema de la aplicación.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Sección de Variantes Visuales -->
    <AliceCard radius="xl" title="Variantes Visuales">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-2">
        
        <!-- Botón (button) -->
        <AliceFlex direction="col" gap="sm" class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/50 dark:bg-slate-900/30">
          <AliceText variant="subtitle" weight="bold">Botón Autónomo</AliceText>
          <AliceText variant="caption" color="muted">Variante estándar con borde y fondo, para barras de navegación.</AliceText>
          <AliceFlex class="mt-auto pt-2">
            <AliceThemeToggle variant="button" />
          </AliceFlex>
        </AliceFlex>

        <!-- Minimalista (minimal) -->
        <AliceFlex direction="col" gap="sm" class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/50 dark:bg-slate-900/30">
          <AliceText variant="subtitle" weight="bold">Minimalista (Ghost)</AliceText>
          <AliceText variant="caption" color="muted">Sólo el ícono interactivo con fondo sutil en hover, ideal para espacios densos.</AliceText>
          <AliceFlex class="mt-auto pt-2">
            <AliceThemeToggle variant="minimal" />
          </AliceFlex>
        </AliceFlex>

        <!-- Switch (switch) -->
        <AliceFlex direction="col" gap="sm" class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/50 dark:bg-slate-900/30">
          <AliceText variant="subtitle" weight="bold">Interruptor (Switch)</AliceText>
          <AliceText variant="caption" color="muted">Interruptor deslizable moderno e intuitivo con íconos integrados en la perilla.</AliceText>
          <AliceFlex class="mt-auto pt-2 gap-4 items-center">
            <AliceThemeToggle variant="switch" />
            <AliceThemeToggle variant="switch" allow-system />
            <AliceText variant="caption" color="muted">(Estándar vs 3-Way)</AliceText>
          </AliceFlex>
        </AliceFlex>

        <!-- Segmentado (segmented) -->
        <AliceFlex direction="col" gap="sm" class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/50 dark:bg-slate-900/30 lg:col-span-3">
          <AliceText variant="subtitle" weight="bold">Segmentado (Segmented Control)</AliceText>
          <AliceText variant="caption" color="muted">Botones contiguos con el estado activo claramente resaltado. Soporta modo binario y modo de tres vías (sistema).</AliceText>
          <AliceFlex direction="col" gap="md" class="mt-2">
            <AliceFlex gap="sm" align="center">
              <AliceThemeToggle variant="segmented" />
              <AliceText variant="caption" color="muted">(Estándar de 2 modos)</AliceText>
            </AliceFlex>
            <AliceFlex gap="sm" align="center">
              <AliceThemeToggle variant="segmented" allow-system />
              <AliceText variant="caption" color="muted">(Con soporte de Sistema de 3 modos)</AliceText>
            </AliceFlex>
            <AliceFlex gap="sm" align="center">
              <AliceThemeToggle variant="segmented" allow-system icon-only />
              <AliceText variant="caption" color="muted">(Soporte de Sistema, sólo íconos)</AliceText>
            </AliceFlex>
          </AliceFlex>
        </AliceFlex>

      </div>
    </AliceCard>

    <!-- Variantes de Tamaño -->
    <AliceCard radius="xl" title="Escala de Tamaños">
      <AliceFlex direction="col" gap="lg" class="py-2">
        <AliceText variant="body" color="muted">
          Todos los diseños se adaptan dinámicamente usando la escala de tamaños estándar (`sm`, `md`, `lg`).
        </AliceText>

        <AliceRow gap="md" collapse-at="md">
          <AliceCol :span="1">
            <AliceFlex direction="col" gap="md" class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/50 dark:bg-slate-900/30">
              <AliceText variant="subtitle" weight="bold">Tamaño Pequeño (sm)</AliceText>
              <AliceFlex gap="sm" align="center" class="flex-wrap">
                <AliceThemeToggle variant="button" size="sm" />
                <AliceThemeToggle variant="minimal" size="sm" />
                <AliceThemeToggle variant="switch" size="sm" />
                <AliceThemeToggle variant="segmented" size="sm" allow-system />
              </AliceFlex>
            </AliceFlex>
          </AliceCol>

          <AliceCol :span="1">
            <AliceFlex direction="col" gap="md" class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/50 dark:bg-slate-900/30">
              <AliceText variant="subtitle" weight="bold">Tamaño Mediano (md - Default)</AliceText>
              <AliceFlex gap="sm" align="center" class="flex-wrap">
                <AliceThemeToggle variant="button" size="md" />
                <AliceThemeToggle variant="minimal" size="md" />
                <AliceThemeToggle variant="switch" size="md" />
                <AliceThemeToggle variant="segmented" size="md" allow-system />
              </AliceFlex>
            </AliceFlex>
          </AliceCol>

          <AliceCol :span="1">
            <AliceFlex direction="col" gap="md" class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/50 dark:bg-slate-900/30">
              <AliceText variant="subtitle" weight="bold">Tamaño Grande (lg)</AliceText>
              <AliceFlex gap="sm" align="center" class="flex-wrap">
                <AliceThemeToggle variant="button" size="lg" />
                <AliceThemeToggle variant="minimal" size="lg" />
                <AliceThemeToggle variant="switch" size="lg" />
                <AliceThemeToggle variant="segmented" size="lg" allow-system />
              </AliceFlex>
            </AliceFlex>
          </AliceCol>
        </AliceRow>
      </AliceFlex>
    </AliceCard>

    <!-- Variante Barra Lateral (sidebar) -->
    <AliceCard radius="xl" title="Variante Barra Lateral (sidebar)">
      <AliceText variant="body" color="muted" class="mb-4">
        Diseñado para integrarse perfectamente en el menú lateral (`AliceSidebar`), adaptándose reactivamente a su estado de expansión.
      </AliceText>

      <AliceRow gap="md" collapse-at="md" class="py-2">
        <!-- Simulación Sidebar Expandido -->
        <AliceCol :span="1">
          <AliceContainer padding="md">
            <AliceFlex direction="col" gap="md">
              <AliceText variant="caption" color="muted">Simulación de Menú Expandido</AliceText>
              <!-- Fondo simulado de barra lateral -->
              <AliceContainer padding="sm" border-variant="light" style="background-color: rgba(0,0,0,0.02); max-width: 260px;">
                <AliceThemeToggle variant="sidebar" :expanded="true" />
              </AliceContainer>
            </AliceFlex>
          </AliceContainer>
        </AliceCol>

        <!-- Simulación Sidebar Colapsado -->
        <AliceCol :span="1">
          <AliceContainer padding="md">
            <AliceFlex direction="col" gap="md">
              <AliceText variant="caption" color="muted">Simulación de Menú Colapsado</AliceText>
              <!-- Fondo simulado de barra lateral colapsada -->
              <AliceContainer padding="sm" border-variant="light" style="background-color: rgba(0,0,0,0.02); max-width: 68px;">
                <AliceThemeToggle variant="sidebar" :expanded="false" />
              </AliceContainer>
            </AliceFlex>
          </AliceContainer>
        </AliceCol>
      </AliceRow>
    </AliceCard>

    <!-- Estados Inactivos (disabled) -->
    <AliceCard radius="xl" title="Estados Inactivos (disabled)">
      <AliceFlex gap="md" align="center" class="py-2 flex-wrap">
        <AliceThemeToggle variant="button" disabled />
        <AliceThemeToggle variant="minimal" disabled />
        <AliceThemeToggle variant="switch" disabled />
        <AliceThemeToggle variant="segmented" allow-system disabled />
      </AliceFlex>
    </AliceCard>

  </AliceFlex>
</template>

