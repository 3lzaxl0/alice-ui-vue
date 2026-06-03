<script setup lang="ts">
import { AlicePanel, AliceText } from '@shared/alice-ui'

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
  slotContent?: string
  label?: string
  sections?: ShowcaseSection[]
}>()
</script>

<template>
  <AlicePanel
    :title="typeof stateProps.title === 'string' ? stateProps.title : (label || 'Panel')"
    v-bind="stateProps"
  >
    <AliceText>
      {{ slotContent || 'Contenido interno del panel.' }}
    </AliceText>
  </AlicePanel>
</template>
