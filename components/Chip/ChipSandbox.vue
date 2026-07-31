<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import AliceChip from './Chip.vue'
import AliceFlex from '../Flex/Flex.vue'

const props = defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>

<template>
  <AliceFlex align="center" justify="center" class="w-full h-full p-4">
    <AliceChip
      v-bind="props.demoState"
      @click="emit('updateProp', 'active', !props.demoState.active)"
    >
      {{ props.demoState.slotContent || props.demoState.label || 'Categoría Filtro' }}
    </AliceChip>
  </AliceFlex>
</template>
