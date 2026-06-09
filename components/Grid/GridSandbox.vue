<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceContainer, AliceGrid, AliceGridItem, AliceCard, AliceText } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceContainer padding="sm" border-style="dashed">
    <AliceGrid v-bind="demoState">
      <AliceGridItem>
        <AliceCard radius="md" class="p-4 bg-muted/20">
          <AliceText weight="bold">Item A</AliceText>
          <AliceText variant="body" color="muted">Elemento 1 de la grilla</AliceText>
        </AliceCard>
      </AliceGridItem>
      <AliceGridItem>
        <AliceCard radius="md" class="p-4 bg-muted/20">
          <AliceText weight="bold">Item B</AliceText>
          <AliceText variant="body" color="muted">Elemento 2 de la grilla</AliceText>
        </AliceCard>
      </AliceGridItem>
      <AliceGridItem>
        <AliceCard radius="md" class="p-4 bg-muted/20">
          <AliceText weight="bold">Item C</AliceText>
          <AliceText variant="body" color="muted">Elemento 3 de la grilla</AliceText>
        </AliceCard>
      </AliceGridItem>
    </AliceGrid>
  </AliceContainer>
</template>
