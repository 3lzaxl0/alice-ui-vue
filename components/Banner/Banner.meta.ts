import type { ComponentDoc } from '../../types'

export const bannerMeta: ComponentDoc = {
  name: 'AliceBanner',
  description:
    'Banner informativo premium para destacar anuncios, alertas importantes o mensajes de estado generales en la interfaz. Soporta iconos semánticos, acciones laterales mediante slots y estilos suaves (soft) o rellenos (filled).',
  category: 'Feedback',
  props: [
    { name: 'variant', type: "'primary' | 'success' | 'warning' | 'error' | 'info' | 'gray'", default: "'primary'", description: 'La variante semántica de color para el banner.' },
    { name: 'type', type: "'soft' | 'filled'", default: "'soft'", description: 'Estilo de fondo y contraste del banner (sutil o de alto impacto).' },
    { name: 'icon', type: 'Component', default: 'undefined', description: 'Icono decorativo opcional de Lucide a renderizar a la izquierda.' },
  ],
  demoOptions: [
    { key: 'variant', label: 'Variante Semántica', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info', 'gray'], value: 'primary' },
    { key: 'type', label: 'Estilo de Fondo', type: 'select', options: ['soft', 'filled'], value: 'soft' },
    { key: 'hasIcon', label: 'Mostrar Icono', type: 'boolean', value: true },
    { key: 'hasAction', label: 'Mostrar Acción (botón)', type: 'boolean', value: true },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.variant && opts.variant !== 'primary') attrs.push(`  variant="${opts.variant}"`)
    if (opts.type && opts.type !== 'soft') attrs.push(`  type="${opts.type}"`)
    if (opts.hasIcon) attrs.push(`  :icon="Megaphone"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    const actionSlot = opts.hasAction
      ? `\n    <template #action>\n      <AliceButton size="sm" variant="primary">Revisar</AliceButton>\n    </template>`
      : ''

    return `<script setup lang="ts">
import { Megaphone } from 'lucide-vue-next'
import { AliceBanner${opts.hasAction ? ', AliceButton' : ''} } from '@shared/alice-ui'
</script>

<template>
  <AliceBanner${attrsStr}>
    ¡Atención! Hemos actualizado los términos del servicio. Por favor, revísalos antes de continuar.${actionSlot}
  </AliceBanner>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes Semánticas y de Contraste',
      wrapInCard: false,
      items: [
        {
          label: 'Galería de Banners',
          props: {},
        },
      ],
    },
  ],
}
