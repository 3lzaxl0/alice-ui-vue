<script setup lang="ts">
import { AliceContainer, AliceText } from '@shared/alice-ui'

interface ShowcaseItem {
  label: string
  props: Record<string, unknown>
}

interface ShowcaseSection {
  title: string
  wrapInCard?: boolean
  items: ShowcaseItem[]
}

defineProps<{
  componentName: string
  stateProps: Record<string, unknown>
  label?: string
  sections?: ShowcaseSection[]
}>()
</script>

<template>
  <div class="w-full flex flex-col gap-4">
    <AliceContainer
      :padding="typeof stateProps.padding === 'string' ? (stateProps.padding as any) : 'lg'"
      :radius="typeof stateProps.radius === 'string' ? (stateProps.radius as any) : '3xl'"
      :border-variant="typeof stateProps.borderVariant === 'string' ? (stateProps.borderVariant as any) : 'default'"
      :shadow="typeof stateProps.shadow === 'string' ? (stateProps.shadow as any) : 'sm'"
      :pattern="typeof stateProps.pattern === 'string' ? (stateProps.pattern as any) : 'none'"
      :border-style="typeof stateProps.borderStyle === 'string' ? (stateProps.borderStyle as any) : 'solid'"
      :loading="stateProps.loading === true"
      class="w-full"
    >
      <AliceText>
        {{ label || 'Ejemplo de Contenedor' }}
      </AliceText>
    </AliceContainer>
  </div>
</template>
