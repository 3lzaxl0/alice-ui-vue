<script setup lang="ts">
import { AliceTooltip, AliceButton, AliceFlex, AliceCard, AliceText } from '@shared/alice-ui'
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Ayudas Contextuales (Tooltips)</AliceText>
        <AliceText variant="body" color="muted">
          Los tooltips ayudan a explicar funciones u opciones complejas de la interfaz de usuario en espacios pequeños.
          Pasa el cursor sobre cualquiera de los botones inferiores para visualizar el comportamiento en cada posición.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Galería de Posiciones -->
    <AliceCard radius="xl" title="Demostración de Posiciones Cardinales">
      <AliceFlex align="center" justify="center" gap="xl" :wrap="true" class="py-12 w-full">
        
        <AliceTooltip content="Tooltip flotando arriba (top)" position="top">
          <AliceButton variant="info" design="outline">
            Arriba (Top)
          </AliceButton>
        </AliceTooltip>

        <AliceTooltip content="Tooltip flotando abajo (bottom)" position="bottom">
          <AliceButton variant="info" design="outline">
            Abajo (Bottom)
          </AliceButton>
        </AliceTooltip>

        <AliceTooltip content="Tooltip flotando a la izquierda (left)" position="left">
          <AliceButton variant="info" design="outline">
            Izquierda (Left)
          </AliceButton>
        </AliceTooltip>

        <AliceTooltip content="Tooltip flotando a la derecha (right)" position="right">
          <AliceButton variant="info" design="outline">
            Derecha (Right)
          </AliceButton>
        </AliceTooltip>

      </AliceFlex>
    </AliceCard>

    <!-- Ejemplo avanzado con texto enriquecido/dashed border -->
    <AliceCard radius="xl" title="Uso con textos informativos">
      <AliceFlex direction="col" gap="sm">
        <AliceText variant="body">
          Las palabras con una línea discontinua inferior suelen denotar términos técnicos. Puedes pasar el cursor sobre
          <AliceTooltip content="Representación de Estado de Transferencia de Recursos" position="top">
            <span class="border-b border-dashed border-indigo-500 font-semibold text-indigo-600 dark:text-indigo-400 cursor-help">REST API</span>
          </AliceTooltip>
          o sobre
          <AliceTooltip content="Lenguaje de Marcado de Hipertexto utilizado para estructurar páginas web" position="bottom" max-width="200px">
            <span class="border-b border-dashed border-emerald-500 font-semibold text-emerald-600 dark:text-emerald-400 cursor-help">HTML5</span>
          </AliceTooltip>
          para ver glosarios breves en tiempo real.
        </AliceText>
      </AliceFlex>
    </AliceCard>

  </AliceFlex>
</template>
