import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const containerMeta: ComponentDoc = {
  name: 'AliceContainer',
  description: 'Contenedor visual multipropósito con soporte para paddings y bordes redondeados altamente configurables, estados de carga nativos y texturas decorativas de fondo (cebreado/puntos). Diseñado para encapsular y estructurar áreas de contenido genéricas.',
  category: 'Contenedores',
  props: [
    { name: 'padding', type: 'none | sm | md | lg | xl | 2xl', default: 'lg', description: 'Grosor del espaciado interno (padding) del contenedor.' },
    { name: 'radius', type: 'none | sm | md | lg | xl | 2xl | 3xl | full', default: '2xl', description: 'Radio de redondeado de las esquinas.' },
    { name: 'borderVariant', type: 'default | primary | success | warning | error | info | light | none', default: 'default', description: 'Variante de color de borde del contenedor.' },
    { name: 'shadow', type: 'none | sm | md | lg | xl | panel', default: 'sm', description: 'Fuerza de la sombra proyectada por el contenedor.' },
    { name: 'pattern', type: 'none | zebra | dots', default: 'none', description: 'Patrón o textura de fondo decorativa.' },
    { name: 'borderStyle', type: 'solid | dashed | dotted | none', default: 'solid', description: 'Estilo de la línea del borde del contenedor.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Muestra una capa superior translúcida de carga.' },
    { name: 'loadingText', type: 'string', default: "'Cargando información...'", description: 'Texto que acompaña al indicador de carga.' },
    { name: 'loadingType', type: 'spinner | skeleton', default: 'spinner', description: 'Tipo de animación visual para la carga.' }
  ],
  demoOptions: [
    { key: 'padding', label: 'Padding', type: 'select', options: ['none', 'sm', 'md', 'lg', 'xl', '2xl'], value: 'lg' },
    { key: 'radius', label: 'Radio (Radius)', type: 'select', options: ['none', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'], value: 'xl' },
    { key: 'borderVariant', label: 'Variante de Borde', type: 'select', options: ['default', 'primary', 'success', 'warning', 'error', 'info', 'light', 'none'], value: 'default' },
    { key: 'shadow', label: 'Sombra', type: 'select', options: ['none', 'sm', 'md', 'lg', 'xl', 'panel'], value: 'sm' },
    { key: 'pattern', label: 'Patrón de Fondo', type: 'select', options: ['none', 'zebra', 'dots'], value: 'none' },
    { key: 'borderStyle', label: 'Estilo de Borde', type: 'select', options: ['solid', 'dashed', 'dotted', 'none'], value: 'solid' },
    { key: 'loading', label: 'Cargando', type: 'boolean', value: false }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.padding && opts.padding !== 'lg') attrs.push(`    padding="${opts.padding}"`)
    if (opts.radius && opts.radius !== '3xl') attrs.push(`    radius="${opts.radius}"`)
    if (opts.borderVariant && opts.borderVariant !== 'default') attrs.push(`    border-variant="${opts.borderVariant}"`)
    if (opts.shadow && opts.shadow !== 'sm') attrs.push(`    shadow="${opts.shadow}"`)
    if (opts.pattern && opts.pattern !== 'none') attrs.push(`    pattern="${opts.pattern}"`)
    if (opts.borderStyle && opts.borderStyle !== 'solid') attrs.push(`    border-style="${opts.borderStyle}"`)
    if (opts.loading === true) attrs.push(`    :loading="true"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '

    return `<script setup lang="ts">
import { AliceContainer, AliceText } from '@shared/alice-ui'
</script>

<template>
  <AliceContainer${attrsStr}>
    <AliceText>
      Este es el contenido dentro del contenedor estructurado.
    </AliceText>
  </AliceContainer>
</template>`
  },
  showcaseSections: [
    {
      title: 'Patrones de Fondo (pattern)',
      wrapInCard: true,
      items: [
        { label: 'Zebra', props: { pattern: 'zebra', padding: 'md', radius: 'lg' } },
        { label: 'Dots (Puntos)', props: { pattern: 'dots', padding: 'md', radius: 'lg' } }
      ]
    },
    {
      title: 'Estilos de Borde (borderStyle)',
      wrapInCard: true,
      items: [
        { label: 'Dashed (Líneas)', props: { borderStyle: 'dashed', borderVariant: 'primary', padding: 'md', radius: 'lg' } },
        { label: 'Dotted (Puntos)', props: { borderStyle: 'dotted', borderVariant: 'success', padding: 'md', radius: 'lg' } }
      ]
    }
  ]
}
