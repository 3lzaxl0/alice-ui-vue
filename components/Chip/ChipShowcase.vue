<script setup lang="ts">
import { ref } from 'vue'
import AliceChip from './Chip.vue'
import AliceCard from '../Card/Card.vue'
import AliceFlex from '../Flex/Flex.vue'

defineProps<{ stateProps?: Record<string, unknown>; slotContent?: string; label?: string }>()

const selectedFilters = ref(['vue', 'tailwind'])

const toggleFilter = (id: string) => {
  if (selectedFilters.value.includes(id)) {
    selectedFilters.value = selectedFilters.value.filter(f => f !== id)
  } else {
    selectedFilters.value.push(id)
  }
}
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    <AliceCard title="Estados de Selección (active)" radius="xl">
      <AliceFlex gap="md" wrap class="w-full">
        <AliceChip
          :active="selectedFilters.includes('vue')"
          @click="toggleFilter('vue')"
        >
          Vue.js
        </AliceChip>
        <AliceChip
          :active="selectedFilters.includes('react')"
          @click="toggleFilter('react')"
        >
          React
        </AliceChip>
        <AliceChip
          :active="selectedFilters.includes('tailwind')"
          @click="toggleFilter('tailwind')"
        >
          Tailwind CSS
        </AliceChip>
        <AliceChip
          :active="selectedFilters.includes('typescript')"
          @click="toggleFilter('typescript')"
        >
          TypeScript
        </AliceChip>
      </AliceFlex>
    </AliceCard>

    <AliceCard title="Tamaños Físicos (size)" radius="xl">
      <AliceFlex gap="md" align="center" wrap class="w-full">
        <AliceChip size="sm" active>Small (sm)</AliceChip>
        <AliceChip size="md" active>Medium (md)</AliceChip>
        <AliceChip size="lg" active>Large (lg)</AliceChip>
      </AliceFlex>
    </AliceCard>

    <AliceCard title="Estado Deshabilitado" radius="xl">
      <AliceFlex gap="md" align="center" wrap class="w-full">
        <AliceChip disabled>Chip Deshabilitado</AliceChip>
        <AliceChip disabled active>Chip Activo Deshabilitado</AliceChip>
      </AliceFlex>
    </AliceCard>
  </AliceFlex>
</template>
