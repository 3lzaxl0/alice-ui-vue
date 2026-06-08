<script setup lang="ts">
import { ref } from 'vue'
import { AliceFlex, AliceCard, AliceText, AliceLoading, AliceButton, AliceRow, AliceCol } from '@shared/alice-ui'

const showOverlaySpinner = ref(false)
const showOverlaySkeleton = ref(false)
const showOverlayMaster = ref(false)
const masterProgress = ref(0)

function runSpinnerSimulation() {
  showOverlaySpinner.value = true
  setTimeout(() => {
    showOverlaySpinner.value = false
  }, 3000)
}

function runSkeletonSimulation() {
  showOverlaySkeleton.value = true
  setTimeout(() => {
    showOverlaySkeleton.value = false
  }, 3000)
}

function runMasterSimulation() {
  masterProgress.value = 0
  showOverlayMaster.value = true
  
  const interval = setInterval(() => {
    masterProgress.value += 10
    if (masterProgress.value >= 100) {
      clearInterval(interval)
      setTimeout(() => {
        showOverlayMaster.value = false
      }, 500)
    }
  }, 350)
}
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Cargadores y Transiciones (Loading)</AliceText>
        <AliceText variant="body" color="muted">
          Componente estructurado para retroalimentar al usuario de forma elegante durante transiciones asíncronas de datos.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Simulaciones de Carga Directas -->
    <AliceCard radius="xl" title="Simulaciones de Carga">
      <AliceLoading :active="showOverlaySpinner" type="spinner" text="Actualizando base de datos..." />
      <AliceLoading :active="showOverlaySkeleton" type="skeleton" />
      <AliceRow gap="md" collapse-at="md" class="py-2">
        <AliceCol :span="1">
          <AliceFlex direction="col" gap="sm" class="h-full justify-between">
            <AliceText variant="subtitle" weight="bold">Spinner Overlay</AliceText>
            <AliceText variant="caption" color="muted">Superpone un cargador circular sutil con efecto de difuminado sobre el contenedor.</AliceText>
            <AliceButton variant="primary" design="outline" size="sm" @click="runSpinnerSimulation">
              Simular Spinner (3s)
            </AliceButton>
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="sm" class="h-full justify-between">
            <AliceText variant="subtitle" weight="bold">Skeleton Layout</AliceText>
            <AliceText variant="caption" color="muted">Superpone una maqueta animada que simula la forma futura de los datos de destino.</AliceText>
            <AliceButton variant="primary" design="outline" size="sm" @click="runSkeletonSimulation">
              Simular Esqueleto (3s)
            </AliceButton>
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="sm" class="h-full justify-between">
            <AliceText variant="subtitle" weight="bold">Master Overlay (Pantalla Completa)</AliceText>
            <AliceText variant="caption" color="muted">Bloquea por completo el viewport para procesos críticos del sistema (como subir facturas).</AliceText>
            <AliceButton variant="primary" size="sm" @click="runMasterSimulation">
              Simular Bloqueo Completo
            </AliceButton>
          </AliceFlex>
        </AliceCol>
      </AliceRow>
    </AliceCard>

    <!-- Muestrario de Spinners -->
    <AliceCard radius="xl" title="Muestrario Estático de Spinners">
      <AliceRow gap="md" collapse-at="sm" class="py-4">
        
        <AliceCol :span="1">
          <AliceFlex direction="col" gap="sm" align="center" class="p-4 border border-slate-200 dark:border-white/10 rounded-xl relative min-h-[140px]">
            <AliceText variant="caption" weight="bold">Primary</AliceText>
            <AliceLoading active :blur="false" transparent type="spinner" variant="primary" text="" />
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="sm" align="center" class="p-4 border border-slate-200 dark:border-white/10 rounded-xl relative min-h-[140px]">
            <AliceText variant="caption" weight="bold">Success</AliceText>
            <AliceLoading active :blur="false" transparent type="spinner" variant="success" text="" />
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="sm" align="center" class="p-4 border border-slate-200 dark:border-white/10 rounded-xl relative min-h-[140px]">
            <AliceText variant="caption" weight="bold">Warning</AliceText>
            <AliceLoading active :blur="false" transparent type="spinner" variant="warning" text="" />
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="sm" align="center" class="p-4 border border-slate-200 dark:border-white/10 rounded-xl relative min-h-[140px]">
            <AliceText variant="caption" weight="bold">Error</AliceText>
            <AliceLoading active :blur="false" transparent type="spinner" variant="error" text="" />
          </AliceFlex>
        </AliceCol>

      </AliceRow>
    </AliceCard>

    <!-- Overlay Loader Components (Interactivos) -->
    <AliceLoading 
      :active="showOverlayMaster" 
      type="master" 
      fixed
      text="Procesando Transacción..." 
      description="Sincronizando cobros y generando su factura. Por favor no cierre el navegador."
      :progress="masterProgress" 
    />

  </AliceFlex>
</template>
