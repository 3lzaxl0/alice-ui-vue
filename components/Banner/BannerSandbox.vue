<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { computed } from 'vue'
import { AliceBanner, AliceButton } from '@shared/alice-ui'
import { Info, CheckCircle2, AlertTriangle, AlertCircle, Megaphone, Bell } from 'lucide-vue-next'

const props = defineProps<{ demoState: Record<string, any> }>()

const activeIcon = computed(() => {
  if (!props.demoState.hasIcon) return undefined
  const iconMap: Record<string, any> = {
    primary: Megaphone,
    success: CheckCircle2,
    warning: AlertTriangle,
    error: AlertCircle,
    info: Info,
    gray: Bell,
  }
  return iconMap[props.demoState.variant] || Info
})
</script>

<template>
  <AliceBanner
    :variant="demoState.variant"
    :type="demoState.type"
    :icon="activeIcon"
  >
    <span class="text-sm font-semibold">
      Este es un banner de demostración. Puedes personalizar su variante de color y diseño desde el panel lateral derecho de opciones.
    </span>
    <template v-if="demoState.hasAction" #action>
      <AliceButton
        size="sm"
        :variant="demoState.variant === 'gray' ? 'ghost' : 'primary'"
      >
        Aceptar
      </AliceButton>
    </template>
  </AliceBanner>
</template>
