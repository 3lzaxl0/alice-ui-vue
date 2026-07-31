<script setup lang="ts">
import { ref } from 'vue'
import AliceColorSwatch from './ColorSwatch.vue'
import AliceCard from '../Card/Card.vue'
import AliceFlex from '../Flex/Flex.vue'

defineProps<{ stateProps?: Record<string, unknown>; slotContent?: string; label?: string }>()

const selectedColor = ref('Azul')

const colors = [
  { name: 'Azul', hex: '#2563EB' },
  { name: 'Esmeralda', hex: '#10B981' },
  { name: 'Púrpura', hex: '#8B5CF6' },
  { name: 'Ámbar', hex: '#F59E0B' },
  { name: 'Rojo', hex: '#EF4444' },
  { name: 'Blanco', hex: '#FFFFFF' },
]
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    <AliceCard title="Modo Pill (pill)" radius="xl">
      <AliceFlex gap="md" wrap class="w-full">
        <AliceColorSwatch
          v-for="c in colors"
          :key="c.name"
          mode="pill"
          :name="c.name"
          :hex="c.hex"
          :active="selectedColor === c.name"
          @click="selectedColor = c.name"
        />
      </AliceFlex>
    </AliceCard>

    <AliceCard title="Modo Círculo (circle)" radius="xl">
      <AliceFlex gap="md" align="center" wrap class="w-full">
        <AliceColorSwatch
          v-for="c in colors"
          :key="c.name"
          mode="circle"
          :name="c.name"
          :hex="c.hex"
          :active="selectedColor === c.name"
          @click="selectedColor = c.name"
        />
      </AliceFlex>
    </AliceCard>

    <AliceCard title="Sin Etiqueta (showLabel = false)" radius="xl">
      <AliceFlex gap="md" wrap class="w-full">
        <AliceColorSwatch
          v-for="c in colors"
          :key="c.name"
          mode="pill"
          :show-label="false"
          :name="c.name"
          :hex="c.hex"
          :active="selectedColor === c.name"
          @click="selectedColor = c.name"
        />
      </AliceFlex>
    </AliceCard>
  </AliceFlex>
</template>
