<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref, watch } from 'vue'
import { AliceContainer, AliceImagePreview, AliceButton, AliceFlex, AliceText } from '@shared/alice-ui'

const props = defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{
  updateProp: [key: string, value: any]
}>()

const localShow = ref(props.demoState.show)

watch(() => props.demoState.show, (newVal) => {
  localShow.value = newVal
})
watch(localShow, (newVal) => {
  emit('updateProp', 'show', newVal)
})
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex direction="col" align="center" justify="center" gap="sm" class="h-48 w-full">
      <AliceText variant="caption" color="muted" class="text-center">
        Haz clic para abrir el visor. Usa rueda del ratón, teclas (+/-), (R), (B), (F) y (D).
      </AliceText>
      <AliceButton variant="primary" @click="localShow = true">
        Abrir Visor de Imagen
      </AliceButton>
    </AliceFlex>

    <AliceImagePreview
      v-model:show="localShow"
      :src="demoState.src"
      :title="demoState.title"
      :download-name="demoState.downloadName"
      :canvas-bg="demoState.canvasBg"
      :variant="demoState.variant"
    />
  </AliceContainer>
</template>
