<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceInput, AliceFlex } from '@shared/alice-ui'
import { Mail } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceInput
      v-bind="demoState"
      id="sandbox-input"
      :model-value="demoState.modelValue ?? ''"
      :icon="demoState.hasIcon ? Mail : undefined"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>