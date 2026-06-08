import type { ComponentDoc } from '../../types'

export const loadingMeta: ComponentDoc = {
  name: 'AliceLoading',
  description:
    'Componente premium para indicar estados de carga y transiciones de datos. Soporta vistas superpuestas (con difuminado de fondo), animaciones de spinner clásico, maquetas de esqueleto (skeleton), y un modo de bloqueo de pantalla completa (master) con barra de progreso integrada.',
  category: 'Feedback',
  props: [
    { name: 'active', type: 'boolean', default: 'false', description: 'Controla si el componente de carga está visible y activo.' },
    { name: 'type', type: "'spinner' | 'skeleton' | 'master'", default: "'spinner'", description: 'El tipo de diseño de carga (spinner animado, maqueta de esqueleto, o bloqueo total de pantalla).' },
    { name: 'text', type: 'string', default: "'Cargando...'", description: 'Texto principal a mostrar durante la carga.' },
    { name: 'description', type: 'string', default: "''", description: 'Texto descriptivo secundario (solo en tipo master).' },
    { name: 'progress', type: 'number', default: '0', description: 'Porcentaje de progreso de carga (0-100, solo en tipo master).' },
    { name: 'blur', type: 'boolean', default: 'true', description: 'Aplica un efecto de difuminado de cristal (backdrop-blur) al fondo.' },
    { name: 'transparent', type: 'boolean', default: 'false', description: 'Elimina el color de fondo opaco dejando solo la transparencia.' },
    { name: 'variant', type: "'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'white'", default: "'primary'", description: 'Variante de color para el spinner animado.' },
    { name: 'fixed', type: 'boolean', default: 'false', description: 'Fuerza el cargador a comportarse de forma fixed (pantalla completa) o absolute (local).' },
  ],
  demoOptions: [
    { key: 'active', label: 'Carga Activa', type: 'boolean', value: false },
    { key: 'type', label: 'Tipo de Carga', type: 'select', options: ['spinner', 'skeleton', 'master'], value: 'spinner' },
    { key: 'text', label: 'Texto Principal', type: 'text', value: 'Procesando datos...' },
    { key: 'description', label: 'Descripción (master)', type: 'text', value: 'Sincronizando registros con el servidor, espere un momento...' },
    { key: 'progress', label: 'Progreso % (master)', type: 'text', value: 45 },
    { key: 'variant', label: 'Color Spinner', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info', 'white'], value: 'primary' },
    { key: 'blur', label: 'Difuminar Fondo (blur)', type: 'boolean', value: true },
    { key: 'transparent', label: 'Fondo Transparente', type: 'boolean', value: false },
    { key: 'fixed', label: 'Forzar Pantalla Completa (fixed)', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`  :active="isLoading"`)
    if (opts.type && opts.type !== 'spinner') attrs.push(`  type="${opts.type}"`)
    if (opts.text && opts.text !== 'Cargando...') attrs.push(`  text="${opts.text}"`)
    if (opts.type === 'master') {
      if (opts.description) attrs.push(`  description="${opts.description}"`)
      attrs.push(`  :progress="${opts.progress || 0}"`)
    }
    if (opts.variant && opts.variant !== 'primary') attrs.push(`  variant="${opts.variant}"`)
    if (!opts.blur) attrs.push(`  :blur="false"`)
    if (opts.transparent) attrs.push(`  transparent`)
    if (opts.fixed !== undefined) attrs.push(`  :fixed="${opts.fixed}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { ref } from 'vue'
import {
  AliceContainer,
  AliceFlex,
  AliceText,
  AliceButton,
  AliceRow,
  AliceCol,
  AliceLoading
} from '@shared/alice-ui'

const isLoading = ref(false)

function startLoading() {
  isLoading.value = true
  setTimeout(() => {
    isLoading.value = false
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

      <AliceButton variant="primary" @click="startLoading">
        Iniciar Carga (4s)
      </AliceButton>

      <!-- Tarjetas simuladas de datos en segundo plano -->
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

    <AliceLoading${attrsStr}/>
  </AliceContainer>
</template>`
  },
  showcaseSections: [
    {
      title: 'Modos y Presentaciones de Carga',
      wrapInCard: false,
      items: [
        {
          label: 'Muestrario de AliceLoading',
          props: {},
        },
      ],
    },
  ],
}
