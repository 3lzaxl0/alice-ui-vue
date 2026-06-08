<script setup lang="ts">
import { ref } from 'vue'
import { AliceFlex, AliceCard, AliceText, AliceColorPicker, AliceRow, AliceCol } from '@shared/alice-ui'

const color1 = ref('#6366f1')
const color2 = ref('#10b981')
const color3 = ref('#f59e0b')
</script>

<template>
  <AliceFlex direction="col" gap="lg" class="w-full">
    
    <!-- Introducción -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Selector de Color Aislado (ColorPicker)</AliceText>
        <AliceText variant="body" color="muted">
          Componente de formulario autocontenido para seleccionar colores. Funciona de manera independiente mediante v-model, sin afectar la escala de estilos globales del tema.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Tamaños y Estados -->
    <AliceCard radius="xl" title="Tamaños y Deshabilitación">
      <AliceFlex direction="col" gap="md">
        <AliceText variant="body" color="muted">
          Permite ajustar la dimensión física del botón indicador a través de la propiedad `size` e inhabilitar la interacción con `disabled`.
        </AliceText>
        
        <AliceFlex gap="md" align="center" class="p-4 bg-gray-50/50 dark:bg-slate-900/30 rounded-xl border border-gray-100 dark:border-white/5 flex-wrap">
          <AliceFlex direction="col" gap="xs" align="center">
            <AliceColorPicker v-model="color1" size="sm" />
            <AliceText variant="caption" color="muted">Pequeño (sm)</AliceText>
          </AliceFlex>
          
          <AliceFlex direction="col" gap="xs" align="center">
            <AliceColorPicker v-model="color1" size="md" />
            <AliceText variant="caption" color="muted">Medio (md)</AliceText>
          </AliceFlex>

          <AliceFlex direction="col" gap="xs" align="center">
            <AliceColorPicker v-model="color1" size="lg" />
            <AliceText variant="caption" color="muted">Grande (lg)</AliceText>
          </AliceFlex>

          <AliceFlex direction="col" gap="xs" align="center" class="ml-4 pl-4 border-l border-gray-200 dark:border-white/10">
            <AliceColorPicker v-model="color1" size="md" disabled />
            <AliceText variant="caption" color="muted">Deshabilitado</AliceText>
          </AliceFlex>
        </AliceFlex>
      </AliceFlex>
    </AliceCard>

    <!-- Estados Múltiples Independientes -->
    <AliceCard radius="xl" title="Selectores Independientes">
      <AliceFlex direction="col" gap="md">
        <AliceText variant="body" color="muted">
          Se pueden instanciar múltiples selectores en un mismo formulario, cada uno ligado a su respectivo estado reactivo:
        </AliceText>

        <AliceRow gap="md" collapse-at="md">
          <AliceCol :span="1">
            <div class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/30 dark:bg-slate-900/20 flex items-center justify-between">
              <div>
                <AliceText variant="subtitle" weight="bold">Color de Firma</AliceText>
                <AliceText variant="caption" color="muted">Valor: {{ color2 }}</AliceText>
              </div>
              <AliceColorPicker v-model="color2" />
            </div>
          </AliceCol>

          <AliceCol :span="1">
            <div class="p-4 border border-gray-100 dark:border-white/5 rounded-xl bg-gray-50/30 dark:bg-slate-900/20 flex items-center justify-between">
              <div>
                <AliceText variant="subtitle" weight="bold">Color de Alerta</AliceText>
                <AliceText variant="caption" color="muted">Valor: {{ color3 }}</AliceText>
              </div>
              <AliceColorPicker v-model="color3" :presets="['#ef4444', '#f97316', '#facc15']" />
            </div>
          </AliceCol>
        </AliceRow>
      </AliceFlex>
    </AliceCard>

  </AliceFlex>
</template>
