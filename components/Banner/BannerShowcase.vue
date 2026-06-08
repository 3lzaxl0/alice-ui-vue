<script setup lang="ts">
import { AliceFlex, AliceCard, AliceText, AliceBanner, AliceButton } from '@shared/alice-ui'
import { Megaphone, CheckCircle2, AlertTriangle, AlertCircle, Info, Bell, ArrowRight } from 'lucide-vue-next'
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Banners Informativos</AliceText>
        <AliceText variant="body" color="muted">
          Componente utilizado para notificar anuncios persistentes o temporales a nivel de contenedor o de página completa.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Variantes Soft (Sutiles) -->
    <AliceCard radius="xl" title="Variante Estilo Suave (Soft)">
      <AliceFlex direction="col" gap="md" class="py-2">
        
        <AliceBanner variant="primary" :icon="Megaphone">
          <span class="text-sm font-semibold">Anuncio comercial o actualización importante de la plataforma de ventas.</span>
          <template #action>
            <AliceButton size="sm" design="ghost-subtle" :icon="ArrowRight">Saber más</AliceButton>
          </template>
        </AliceBanner>

        <AliceBanner variant="success" :icon="CheckCircle2">
          <span class="text-sm font-semibold">Su perfil de facturación ha sido aprobado y verificado correctamente.</span>
        </AliceBanner>

        <AliceBanner variant="warning" :icon="AlertTriangle">
          <span class="text-sm font-semibold">La base de datos entrará en mantenimiento programado hoy a las 23:00 UTC.</span>
        </AliceBanner>

        <AliceBanner variant="error" :icon="AlertCircle">
          <span class="text-sm font-semibold">No se pudo renovar su suscripción activa. Por favor, actualice su método de pago.</span>
          <template #action>
            <AliceButton size="sm" variant="error">Pagar</AliceButton>
          </template>
        </AliceBanner>

        <AliceBanner variant="info" :icon="Info">
          <span class="text-sm font-semibold">Hemos añadido nuevas funciones en el panel de inventario y facturación.</span>
        </AliceBanner>

        <AliceBanner variant="gray" :icon="Bell">
          <span class="text-sm font-semibold">Notificación silenciosa de menor prioridad o contenido secundario.</span>
        </AliceBanner>

      </AliceFlex>
    </AliceCard>

    <!-- Variantes Filled (Alto Impacto) -->
    <AliceCard radius="xl" title="Variante Estilo Relleno (Filled)">
      <AliceFlex direction="col" gap="md" class="py-2">

        <AliceBanner variant="primary" type="filled" :icon="Megaphone">
          <span class="text-sm font-semibold">¡Lanzamiento oficial de Alice UI v2! Explora el lienzo de componentes hoy.</span>
          <template #action>
            <AliceButton size="sm" variant="primary" design="outline">Explorar</AliceButton>
          </template>
        </AliceBanner>

        <AliceBanner variant="success" type="filled" :icon="CheckCircle2">
          <span class="text-sm font-semibold">Carga de lote completada. 150 registros fueron importados al servidor.</span>
        </AliceBanner>

        <AliceBanner variant="warning" type="filled" :icon="AlertTriangle">
          <span class="text-sm font-semibold">Advertencia: Límite de almacenamiento al 92%. Libere espacio pronto.</span>
        </AliceBanner>

        <AliceBanner variant="error" type="filled" :icon="AlertCircle">
          <span class="text-sm font-semibold">Error crítico: Conexión interrumpida con la pasarela de pagos.</span>
          <template #action>
            <AliceButton size="sm" variant="error" design="outline">Reintentar</AliceButton>
          </template>
        </AliceBanner>

      </AliceFlex>
    </AliceCard>

  </AliceFlex>
</template>
