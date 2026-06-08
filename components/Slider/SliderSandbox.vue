<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref, watch } from 'vue'
import { AliceContainer, AliceSlider, AliceFlex, AliceText } from '@shared/alice-ui'

const props = defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{
  updateProp: [key: string, value: any]
}>()

const localValue = ref(props.demoState.modelValue)

watch(() => props.demoState.modelValue, (newVal) => {
  localValue.value = newVal
})

watch(localValue, (newVal) => {
  emit('updateProp', 'modelValue', newVal)
})
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex direction="col" gap="md" align="center" justify="center" class="w-full py-6">
      <AliceFlex direction="col" gap="xs" align="center">
        <AliceText variant="h3" weight="bold">{{ localValue }}</AliceText>
        <AliceText variant="caption" color="muted">Valor actual</AliceText>
      </AliceFlex>

      <div class="w-64 max-w-full">
        <AliceSlider
          v-model="localValue"
          :min="demoState.min"
          :max="demoState.max"
          :step="demoState.step"
          :variant="demoState.variant"
          :size="demoState.size"
          :disabled="demoState.disabled"
        />
      </div>
    </AliceFlex>
  </AliceContainer>
</template>
