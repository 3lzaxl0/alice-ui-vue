<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref, watch } from 'vue'
import { AliceColorPicker, AliceContainer, AliceFlex, AliceText } from '@shared/alice-ui'

const props = defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()

const localColor = ref(props.demoState.modelValue ?? '#3b82f6')
watch(() => props.demoState.modelValue, (newVal) => {
  localColor.value = newVal ?? '#3b82f6'
})

const handleUpdate = (val: string) => {
  localColor.value = val
  emit('updateProp', 'modelValue', val)
}
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex direction="col" gap="md" align="center" justify="center">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="h3" weight="bold" align="center">Selector de Color (Aislado)</AliceText>
        <AliceText variant="body" color="muted" align="center">
          Color seleccionado actualmente: <strong :style="{ color: localColor }">{{ localColor }}</strong>
        </AliceText>
      </AliceFlex>

      <AliceColorPicker
        :model-value="localColor"
        :size="demoState.size"
        :disabled="demoState.disabled"
        @update:model-value="handleUpdate"
      />
    </AliceFlex>
  </AliceContainer>
</template>
