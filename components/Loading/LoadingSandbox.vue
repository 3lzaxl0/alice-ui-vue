<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref, watch } from 'vue'
import { AliceContainer, AliceLoading, AliceButton, AliceFlex, AliceText } from '@shared/alice-ui'

const props = defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{
  updateProp: [key: string, value: any]
}>()

const localActive = ref(props.demoState.active)

watch(() => props.demoState.active, (newVal) => {
  localActive.value = newVal
})

watch(localActive, (newVal) => {
  emit('updateProp', 'active', newVal)
})

function triggerLoading() {
  localActive.value = true
  // Auto disable after 4 seconds for a better testing experience (especially for master type)
  setTimeout(() => {
    localActive.value = false
  }, 4000)
}
</script>

<template>
  <AliceContainer padding="lg" border-style="dashed">
    <AliceFlex direction="col" gap="md" align="center" justify="center">
      <AliceFlex direction="col" gap="xs" align="center">
        <AliceText variant="h3" weight="bold">Zona de Pruebas de Carga</AliceText>
        <AliceText variant="body" color="muted">
          Haz clic en el botón inferior para simular un proceso de carga de 4 segundos usando la configuración activa.
        </AliceText>
      </AliceFlex>

      <AliceButton variant="primary" @click="triggerLoading">
        Iniciar Carga (4s)
      </AliceButton>

      <!-- Simulated Data Cards in Background to visualize blur/opacity overlays -->
      <AliceRow gap="sm" :cols="2" style="opacity: 0.3; pointer-events: none; user-select: none; width: 100%;">
        <AliceCol :span="1">
          <AliceContainer padding="md" border-variant="default">
            <AliceFlex direction="col" gap="xs">
              <AliceText variant="caption" color="muted">Fila de control A</AliceText>
              <AliceText variant="subtitle" weight="bold">Estado del Sistema</AliceText>
            </AliceFlex>
          </AliceContainer>
        </AliceCol>
        <AliceCol :span="1">
          <AliceContainer padding="md" border-variant="default">
            <AliceFlex direction="col" gap="xs">
              <AliceText variant="caption" color="muted">Fila de control B</AliceText>
              <AliceText variant="subtitle" weight="bold">Estadísticas Locales</AliceText>
            </AliceFlex>
          </AliceContainer>
        </AliceCol>
      </AliceRow>
    </AliceFlex>

    <!-- Overlay Loader -->
    <AliceLoading
      :active="localActive"
      :type="demoState.type"
      :text="demoState.text"
      :description="demoState.description"
      :progress="Number(demoState.progress || 0)"
      :blur="demoState.blur"
      :transparent="demoState.transparent"
      :variant="demoState.variant"
      :fixed="demoState.fixed"
    />
  </AliceContainer>
</template>
