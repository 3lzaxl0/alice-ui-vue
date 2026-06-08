<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import { AliceContainer, AliceImage, AliceFlex, AliceButton } from '@shared/alice-ui'

const props = defineProps<{ demoState: Record<string, any> }>()

const testUrl = ref(props.demoState.src)

function reloadImage() {
  const original = props.demoState.src || 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&auto=format&fit=crop&q=80'
  testUrl.value = ''
  // Small timeout to show skeleton / spinner loading
  setTimeout(() => {
    // Append a cache-buster query param to force loading state
    testUrl.value = `${original.split('?')[0]}?t=${Date.now()}&w=600&auto=format&fit=crop&q=80`
  }, 400)
}

function triggerError() {
  testUrl.value = 'https://invalid-url-path/image.jpg'
}
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex direction="col" gap="md" align="center" class="w-full">
      
      <!-- Contenedor con tamaño controlado para previsualización -->
      <div class="w-full max-w-sm border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden bg-gray-50 dark:bg-slate-900 shadow-sm">
        <AliceImage
          :src="testUrl"
          :alt="demoState.alt || ''"
          :aspect="demoState.aspect || 'square'"
          :type="demoState.type || 'skeleton'"
          :object-fit="demoState.objectFit || 'cover'"
          :transition="demoState.transition ?? true"
        />
      </div>

      <AliceFlex gap="sm" justify="center">
        <AliceButton variant="primary" size="sm" @click="reloadImage">
          Forzar Recarga (Ver Loader)
        </AliceButton>
        <AliceButton variant="error" size="sm" @click="triggerError">
          Simular Error (Fallback)
        </AliceButton>
      </AliceFlex>
      
    </AliceFlex>
  </AliceContainer>
</template>
