<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceCarousel, AliceCarouselItem, AliceBadge, AliceText, AliceFlex, AliceCard } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true">
    <AliceCarousel
      v-bind="demoState"
      :model-value="demoState.modelValue ?? 0"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    >
      <template #default="{ selected }">
        <AliceCarouselItem
          v-for="(item, idx) in 5"
          :key="idx"
        >
          <AliceCard
            :active="selected === idx"
            class="h-[140px]"
          >
            <AliceFlex direction="col" justify="between" gap="md" :expanded="true" class="h-full">
              <AliceFlex justify="between" align="start" :expanded="true">
                <AliceBadge :label="`Elemento ${idx + 1}`" :variant="selected === idx ? 'primary' : 'default'" />
                <AliceText v-if="selected === idx" variant="caption" color="primary" weight="bold">ACTIVO</AliceText>
              </AliceFlex>
              <AliceFlex direction="col" gap="xs" :expanded="true">
                <AliceText variant="body" weight="semibold">Tarjeta del Carrusel {{ idx + 1 }}</AliceText>
                <AliceText variant="caption" color="muted">Desliza o usa las flechas para explorar</AliceText>
              </AliceFlex>
            </AliceFlex>
          </AliceCard>
        </AliceCarouselItem>
      </template>
    </AliceCarousel>
  </AliceFlex>
</template>