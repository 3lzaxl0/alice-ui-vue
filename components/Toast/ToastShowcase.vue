<script setup lang="ts">
import { AliceButton, AliceFlex, AliceCard, AliceText, addAliceToast } from '@shared/alice-ui'

function launchSuccess() {
  addAliceToast({
    title: 'Guardado con éxito',
    message: 'Todos los cambios fueron almacenados en el servidor en 12ms.',
    type: 'success',
  })
}

function launchInfo() {
  addAliceToast({
    title: 'Actualización disponible',
    message: 'Hay una nueva versión de Alice UI disponible para descargar.',
    type: 'info',
  })
}

function launchWarning() {
  addAliceToast({
    title: 'Espacio casi lleno',
    message: 'Tu espacio de almacenamiento actual está al 85% de capacidad.',
    type: 'warning',
  })
}

function launchError() {
  addAliceToast({
    title: 'Error de servidor',
    message: 'No se pudo conectar con el servicio de base de datos. Intente de nuevo.',
    type: 'error',
  })
}

function launchNeutral() {
  addAliceToast({
    title: 'Notificación neutral',
    message: 'Esta es una alerta informativa de estilo neutral.',
    type: 'neutral',
  })
}
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">

    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Notificaciones Flotantes (Toasts)</AliceText>
        <AliceText variant="body" color="muted">
          Los toasts informan al usuario sobre el resultado de una acción de manera no intrusiva en la esquina inferior derecha.
          Haz clic en los botones inferiores para emitir diferentes variantes semánticas.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Galería de Variantes -->
    <AliceCard radius="xl" title="Demostración de Notificaciones">
      <AliceFlex align="center" justify="center" gap="md" :wrap="true" class="py-8 w-full">

        <AliceButton variant="success" @click="launchSuccess">
          Éxito (Success)
        </AliceButton>

        <AliceButton variant="info" @click="launchInfo">
          Información (Info)
        </AliceButton>

        <AliceButton variant="warning" @click="launchWarning">
          Advertencia (Warning)
        </AliceButton>

        <AliceButton variant="error" @click="launchError">
          Error (Error)
        </AliceButton>

        <AliceButton variant="ghost" @click="launchNeutral">
          Neutral (Neutral)
        </AliceButton>

      </AliceFlex>
    </AliceCard>

  </AliceFlex>
</template>
