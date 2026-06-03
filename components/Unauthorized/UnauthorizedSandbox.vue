<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceUnauthorized } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()

const handleLogout = () => {
  alert('Cerrar sesión clickeado')
}

const handleGoHome = () => {
  alert('Volver al inicio clickeado')
}
</script>

<template>
  <div class="w-full">
    <AliceUnauthorized
      v-bind="demoState"
      @logout="handleLogout"
      @go-home="handleGoHome"
    />
  </div>
</template>
