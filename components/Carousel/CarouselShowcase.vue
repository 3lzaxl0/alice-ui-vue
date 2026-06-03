<script setup lang="ts">
import { AliceCarousel, AliceCarouselItem, AliceBadge, AliceText, AliceFlex, AliceCard } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true">
    <AliceCarousel v-bind="stateProps">
      <template #default>
        <AliceCarouselItem
          v-for="(item, idx) in 6"
          :key="idx"
        >
          <AliceCard class="h-[125px]">
            <AliceFlex direction="col" justify="between" gap="md" :expanded="true" class="h-full">
              <AliceFlex justify="between" align="center" :expanded="true">
                <AliceBadge :label="`Elemento ${idx + 1}`" variant="default" />
                <AliceText variant="caption" color="muted">#{{ idx + 1 }}</AliceText>
              </AliceFlex>
              <AliceFlex direction="col" gap="xs" :expanded="true">
                <AliceText variant="body" weight="semibold">Tarjeta {{ idx + 1 }}</AliceText>
                <AliceText variant="caption" color="muted">Desliza para ver más</AliceText>
              </AliceFlex>
            </AliceFlex>
          </AliceCard>
        </AliceCarouselItem>
      </template>
    </AliceCarousel>
  </AliceFlex>
</template>