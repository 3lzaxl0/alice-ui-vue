<script setup lang="ts">
import { ref } from 'vue'
import { AliceFlex, AliceCard, AliceText, AliceSlider } from '@shared/alice-ui'

const valPrimary = ref(40)
const valSuccess = ref(60)
const valWarning = ref(75)
const valError = ref(25)
const valInfo = ref(90)
const valNeutral = ref(50)

const valSm = ref(30)
const valMd = ref(50)
const valLg = ref(70)
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Control Deslizante (Slider)</AliceText>
        <AliceText variant="body" color="muted">
          Componente interactivo e intuitivo para regular porcentajes, niveles de volumen, opacidad u otros valores continuos.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Variantes de Color -->
    <AliceCard radius="xl" title="Variantes de Color Semánticos">
      <AliceFlex direction="col" gap="md" class="py-2">
        
        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Primary (Valor: {{ valPrimary }})</AliceText>
          <AliceSlider v-model="valPrimary" variant="primary" />
        </AliceFlex>

        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Success (Valor: {{ valSuccess }})</AliceText>
          <AliceSlider v-model="valSuccess" variant="success" />
        </AliceFlex>

        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Warning (Valor: {{ valWarning }})</AliceText>
          <AliceSlider v-model="valWarning" variant="warning" />
        </AliceFlex>

        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Error (Valor: {{ valError }})</AliceText>
          <AliceSlider v-model="valError" variant="error" />
        </AliceFlex>

        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Info (Valor: {{ valInfo }})</AliceText>
          <AliceSlider v-model="valInfo" variant="info" />
        </AliceFlex>

        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Neutral (Valor: {{ valNeutral }})</AliceText>
          <AliceSlider v-model="valNeutral" variant="neutral" />
        </AliceFlex>

      </AliceFlex>
    </AliceCard>

    <!-- Variantes de Tamaño -->
    <AliceCard radius="xl" title="Variantes de Tamaño Físico">
      <AliceFlex direction="col" gap="md" class="py-2">

        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Small (sm)</AliceText>
          <AliceSlider v-model="valSm" size="sm" />
        </AliceFlex>

        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Medium (md - por defecto)</AliceText>
          <AliceSlider v-model="valMd" size="md" />
        </AliceFlex>

        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Large (lg)</AliceText>
          <AliceSlider v-model="valLg" size="lg" />
        </AliceFlex>

      </AliceFlex>
    </AliceCard>

    <!-- Estado Deshabilitado -->
    <AliceCard radius="xl" title="Deshabilitado">
      <AliceFlex direction="col" gap="md" class="py-2">
        <AliceFlex direction="col" gap="xs">
          <AliceText variant="caption" color="muted">Control Deshabilitado (No interactivo)</AliceText>
          <AliceSlider :modelValue="45" disabled />
        </AliceFlex>
      </AliceFlex>
    </AliceCard>

  </AliceFlex>
</template>
