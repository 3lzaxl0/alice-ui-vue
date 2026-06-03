<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceImageUpload, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()

const handleSelect = (file: File) => {
  console.log('Sandbox - Archivo seleccionado:', file.name)
  // Generar un ObjectURL local para simular la carga y previsualización inmediata
  const localUrl = URL.createObjectURL(file)
  emit('updateProp', 'modelValue', localUrl)
}

const handleRemove = (url: string) => {
  console.log('Sandbox - Imagen eliminada:', url)
  emit('updateProp', 'modelValue', '')
}
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceImageUpload
      v-bind="demoState"
      :model-value="demoState.modelValue ?? ''"
      @select="handleSelect"
      @remove="handleRemove"
      class="max-w-md w-full"
    />
  </AliceFlex>
</template>
