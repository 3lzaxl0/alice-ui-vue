<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref, computed } from 'vue'
import AliceListBrowser from './ListBrowser.vue'
import AliceText from '../Text/Text.vue'
import AliceFlex from '../Flex/Flex.vue'
import AliceBadge from '../Badge/Badge.vue'

const props = defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()

const sampleItems: Array<{
  id: string
  title: string
  category: string
  count: number
  variant: 'primary' | 'success' | 'info' | 'warning' | 'error'
}> = [
  { id: '1', title: 'Componentes Core UI', category: 'Librería', count: 65, variant: 'primary' },
  { id: '2', title: 'Formularios y Validación', category: 'Entradas', count: 12, variant: 'success' },
  { id: '3', title: 'Layouts de Aplicación', category: 'Diseño', count: 5, variant: 'info' },
  { id: '4', title: 'Tablas e Informes', category: 'Datos', count: 8, variant: 'warning' },
  { id: '5', title: 'Servicios e Integraciones', category: 'Backend', count: 15, variant: 'error' },
]

const selectedId = ref('1')
const searchQuery = ref('')

const filteredItems = computed(() => {
  if (!searchQuery.value) return sampleItems
  const q = searchQuery.value.toLowerCase()
  return sampleItems.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.category.toLowerCase().includes(q)
  )
})

const handleSelect = (item: any) => {
  selectedId.value = item.id
  emit('updateProp', 'selectedId', item.id)
}
</script>

<template>
  <AliceFlex direction="col" align="center" justify="center" class="w-full h-full p-2">
    <AliceListBrowser
      v-bind="props.demoState"
      :items="filteredItems"
      :selected-id="selectedId"
      v-model:search-query="searchQuery"
      @select="handleSelect"
      @create="() => {}"
    >
      <template #item="{ item, active }">
        <AliceFlex justify="between" align="center" class="w-full py-1">
          <AliceFlex direction="col" gap="xs">
            <AliceText variant="body" weight="medium" :color="active ? 'primary' : 'default'">
              {{ item.title }}
            </AliceText>
            <AliceText variant="caption" color="muted">
              {{ item.category }}
            </AliceText>
          </AliceFlex>
          <AliceBadge :variant="item.variant" type="soft" :label="`${item.count}`" />
        </AliceFlex>
      </template>
    </AliceListBrowser>
  </AliceFlex>
</template>
