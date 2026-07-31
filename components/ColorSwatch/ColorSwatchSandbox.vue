<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import AliceColorSwatch from './ColorSwatch.vue'
import AliceFlex from '../Flex/Flex.vue'

const props = defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>

<template>
  <AliceFlex align="center" justify="center" class="w-full h-full p-4">
    <AliceColorSwatch
      v-bind="props.demoState"
      :name="props.demoState.name || 'Azul Real'"
      :hex="props.demoState.hex || '#2563EB'"
      @click="emit('updateProp', 'active', !props.demoState.active)"
    />
  </AliceFlex>
</template>
