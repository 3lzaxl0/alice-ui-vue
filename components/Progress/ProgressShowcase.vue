<script setup lang="ts">
import { ref } from 'vue'
import { AliceFlex, AliceCard, AliceText, AliceProgress, AliceButton, AliceRow, AliceCol } from '@shared/alice-ui'
import { Play, RotateCcw } from 'lucide-vue-next'

const simulatedProgress = ref(30)
const isSimulating = ref(false)
let simInterval: ReturnType<typeof setInterval> | null = null

function startSimulation() {
  if (isSimulating.value) return
  isSimulating.value = true
  simInterval = setInterval(() => {
    simulatedProgress.value += Math.floor(Math.random() * 8) + 2
    if (simulatedProgress.value >= 100) {
      simulatedProgress.value = 100
      stopSimulation()
    }
  }, 200)
}

function stopSimulation() {
  isSimulating.value = false
  if (simInterval) {
    clearInterval(simInterval)
    simInterval = null
  }
}

function resetSimulation() {
  stopSimulation()
  simulatedProgress.value = 0
}
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Barras de Progreso (Progress)</AliceText>
        <AliceText variant="body" color="muted">
          Componente utilizado para visualizar el porcentaje completado de operaciones de fondo, tareas en lotes o transiciones de carga.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Simulador Interactivo -->
    <AliceCard radius="xl" title="Simulación de Progreso Activo">
      <AliceFlex direction="col" gap="md" class="py-2">
        <AliceText variant="body" color="muted">
          Utiliza los controles inferiores para simular un aumento aleatorio del progreso y observar las transiciones suaves y micro-animaciones.
        </AliceText>

        <div class="p-6 border border-slate-200 dark:border-white/10 rounded-xl bg-slate-50 dark:bg-slate-900/50">
          <AliceProgress
            :value="simulatedProgress"
            label="Descargando paquete de actualización v2.4.0..."
            show-percentage
            variant="primary"
            size="md"
          />
        </div>

        <AliceFlex gap="sm">
          <AliceButton 
            size="sm" 
            variant="primary" 
            :icon="Play"
            :disabled="isSimulating || simulatedProgress >= 100" 
            @click="startSimulation"
          >
            Iniciar Descarga
          </AliceButton>
          <AliceButton 
            size="sm" 
            design="outline" 
            :icon="RotateCcw"
            @click="resetSimulation"
          >
            Reiniciar
          </AliceButton>
        </AliceFlex>
      </AliceFlex>
    </AliceCard>

    <!-- Variantes de Colores Semánticos -->
    <AliceCard radius="xl" title="Variantes de Colores Semánticos">
      <AliceRow gap="md" collapse-at="md" class="py-2">
        <AliceCol :span="1">
          <AliceFlex direction="col" gap="md" class="h-full justify-between p-4 border border-slate-200 dark:border-white/10 rounded-xl">
            <AliceText variant="subtitle" weight="bold">Primary & Info</AliceText>
            <AliceFlex direction="col" gap="sm" class="w-full">
              <AliceProgress :value="75" label="Primary (Predeterminado)" show-percentage variant="primary" />
              <AliceProgress :value="45" label="Info (Información)" show-percentage variant="info" />
            </AliceFlex>
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="md" class="h-full justify-between p-4 border border-slate-200 dark:border-white/10 rounded-xl">
            <AliceText variant="subtitle" weight="bold">Éxito y Alertas</AliceText>
            <AliceFlex direction="col" gap="sm" class="w-full">
              <AliceProgress :value="100" label="Success (Completado)" show-percentage variant="success" />
              <AliceProgress :value="85" label="Warning (Advertencia)" show-percentage variant="warning" />
              <AliceProgress :value="20" label="Error (Fallido)" show-percentage variant="error" />
            </AliceFlex>
          </AliceFlex>
        </AliceCol>
      </AliceRow>
    </AliceCard>

    <!-- Grosores y Tamaños -->
    <AliceCard radius="xl" title="Grosor y Tamaños (Size)">
      <AliceFlex direction="col" gap="md" class="py-2">
        <AliceProgress :value="60" label="Extra Pequeño (xs)" show-percentage size="xs" variant="primary" />
        <AliceProgress :value="60" label="Pequeño (sm)" show-percentage size="sm" variant="success" />
        <AliceProgress :value="60" label="Mediano (md - Default)" show-percentage size="md" variant="info" />
        <AliceProgress :value="60" label="Grande (lg)" show-percentage size="lg" variant="warning" />
      </AliceFlex>
    </AliceCard>

    <!-- Estados Especiales -->
    <AliceCard radius="xl" title="Estados Especiales">
      <AliceRow gap="md" collapse-at="md" class="py-2">
        <AliceCol :span="1">
          <AliceFlex direction="col" gap="md" class="h-full justify-between p-4 border border-slate-200 dark:border-white/10 rounded-xl">
            <AliceText variant="subtitle" weight="bold">Estado Indeterminado</AliceText>
            <AliceText variant="caption" color="muted">Ideal para esperas donde no se conoce el tiempo o volumen de datos a procesar.</AliceText>
            <AliceProgress indeterminate label="Cargando recursos del servidor..." variant="primary" />
          </AliceFlex>
        </AliceCol>

        <AliceCol :span="1">
          <AliceFlex direction="col" gap="md" class="h-full justify-between p-4 border border-slate-200 dark:border-white/10 rounded-xl">
            <AliceText variant="subtitle" weight="bold">Sin Brillo Animado</AliceText>
            <AliceText variant="caption" color="muted">Desactiva el efecto del degradado en movimiento para interfaces más estáticas.</AliceText>
            <AliceProgress :value="70" :animated="false" label="Subida estática sin animación de fondo" show-percentage variant="info" />
          </AliceFlex>
        </AliceCol>
      </AliceRow>
    </AliceCard>

  </AliceFlex>
</template>
