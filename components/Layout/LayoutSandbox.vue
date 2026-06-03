<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceLayout, AliceCard, AliceText, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <div class="w-full h-[400px] flex flex-col">
    <AliceLayout
      :left-width="demoState.leftWidth || '200px'"
      :right-width="demoState.rightWidth || '200px'"
      :gap="demoState.gap || '1rem'"
      :scrollable-center="demoState.scrollableCenter ?? true"
      padding="0"
    >
      <template #top>
        <AliceCard radius="md" shadow="none" class="bg-primary-50 dark:bg-primary-950/20 border-primary-200 py-2">
          <AliceText weight="semibold" align="center" color="primary">Cabecera Superior (#top)</AliceText>
        </AliceCard>
      </template>

      <template #left>
        <AliceCard radius="md" shadow="none" class="bg-gray-50 dark:bg-slate-800/40 h-full flex items-center justify-center">
          <AliceText variant="caption" color="muted" align="center">Lateral Izquierdo<br>(#left)</AliceText>
        </AliceCard>
      </template>

      <AliceCard radius="md" shadow="none" class="h-full border border-gray-200 dark:border-white/10 bg-white dark:bg-slate-900">
        <AliceFlex direction="col" gap="sm">
          <AliceText variant="subtitle" weight="bold">Contenido Central (#center)</AliceText>
          <AliceText variant="caption" color="muted">
            Este es el espacio central donde residen las vistas del portal o páginas principales.
          </AliceText>
        </AliceFlex>
      </AliceCard>

      <template #right>
        <AliceCard radius="md" shadow="none" class="bg-gray-50 dark:bg-slate-800/40 h-full flex items-center justify-center">
          <AliceText variant="caption" color="muted" align="center">Lateral Derecho<br>(#right)</AliceText>
        </AliceCard>
      </template>

      <template #bottom>
        <AliceCard radius="md" shadow="none" class="bg-gray-100 dark:bg-slate-900/40 border-none py-1.5">
          <AliceText variant="caption" align="center" color="muted">Footer de Aplicación (#bottom)</AliceText>
        </AliceCard>
      </template>
    </AliceLayout>
  </div>
</template>
