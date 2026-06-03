<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceMultiSelect, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceMultiSelect
      v-bind="demoState"
      id="sandbox-multiselect"
      :model-value="demoState.modelValue ?? ['vue', 'ts']"
      :options="[
        { label: 'Vue.js', value: 'vue' },
        { label: 'TypeScript', value: 'ts' },
        { label: 'Tailwind CSS', value: 'tailwind' },
        { label: 'Vite', value: 'vite' },
        { label: 'GraphQL', value: 'graphql' }
      ]"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>