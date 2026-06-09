<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceGrid, AliceGridItem, AliceCard, AliceText } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>

<template>
  <AliceGrid v-bind="stateProps">
    <AliceGridItem>
      <AliceCard radius="md" class="p-4 bg-muted/20">
        <AliceText weight="bold">Showcase 1</AliceText>
      </AliceCard>
    </AliceGridItem>
    <AliceGridItem>
      <AliceCard radius="md" class="p-4 bg-muted/20">
        <AliceText weight="bold">Showcase 2</AliceText>
      </AliceCard>
    </AliceGridItem>
    <AliceGridItem>
      <AliceCard radius="md" class="p-4 bg-muted/20">
        <AliceText weight="bold">Showcase 3</AliceText>
      </AliceCard>
    </AliceGridItem>
  </AliceGrid>
</template>
