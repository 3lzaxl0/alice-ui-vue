import type { ComponentDoc } from '../../types'
import { Calendar, Check, X } from 'lucide-vue-next'

export const iconMeta: ComponentDoc = {
  name: 'AliceIcon',
  description: 'Componente contenedor para renderizar iconos consistentes con fondos decorativos semánticos, bordes redondeados y tamaños controlados.',
  category: 'Visualización',
  props: [
    { name: 'icon', type: 'Component', default: 'undefined', description: 'El componente de icono de Lucide a renderizar.' },
    { name: 'variant', type: 'primary | success | warning | error | info | neutral | ghost', default: 'neutral', description: 'Variante de color semántico del icono y su fondo.' },
    { name: 'design', type: 'soft | filled', default: 'soft', description: 'Estilo visual del contenedor: soft (fondo suave con icono de color) o filled (fondo sólido de color con icono blanco).' },
    { name: 'size', type: 'xs | sm | md | lg | xl', default: 'md', description: 'Tamaño del contenedor e icono.' },
    { name: 'radius', type: 'none | sm | md | lg | xl | 2xl | full', default: 'xl', description: 'Radio de borde del fondo del icono.' },
    { name: 'iconSize', type: 'number', default: 'undefined', description: 'Permite forzar un tamaño de icono en píxeles personalizado (omitiendo la escala por defecto).' },
    { name: 'strokeWidth', type: 'number', default: '2', description: 'Grosor del trazo (stroke-width) del icono SVG.' },
  ],
  demoOptions: [
    { key: 'variant', label: 'Variant', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info', 'neutral', 'ghost'], value: 'neutral' },
    { key: 'design', label: 'Design', type: 'select', options: ['soft', 'filled'], value: 'soft' },
    { key: 'size', label: 'Size', type: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'], value: 'md' },
    { key: 'radius', label: 'Radius', type: 'select', options: ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'full'], value: 'xl' },
    { key: 'strokeWidth', label: 'Stroke Width', type: 'select', options: ['1.5', '2', '2.5', '3'], value: '2' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push('    :icon="Calendar"')
    if (opts.variant && opts.variant !== 'neutral') attrs.push(`    variant="${opts.variant}"`)
    if (opts.design && opts.design !== 'soft') attrs.push(`    design="${opts.design}"`)
    if (opts.size && opts.size !== 'md') attrs.push(`    size="${opts.size}"`)
    if (opts.radius && opts.radius !== 'xl') attrs.push(`    radius="${opts.radius}"`)
    if (opts.strokeWidth && String(opts.strokeWidth) !== '2') attrs.push(`    :stroke-width="${opts.strokeWidth}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '

    return `<script setup lang="ts">
import { AliceIcon } from '@shared/alice-ui'
import { Calendar } from 'lucide-vue-next'
</script>

<template>
  <AliceIcon${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes de Color (variant)',
      items: [
        { label: 'Primary (Marca)', props: { icon: Calendar, variant: 'primary' } },
        { label: 'Success (Éxito)', props: { icon: Calendar, variant: 'success' } },
        { label: 'Warning (Advertencia)', props: { icon: Calendar, variant: 'warning' } },
        { label: 'Error (Error)', props: { icon: Calendar, variant: 'error' } },
        { label: 'Info (Información)', props: { icon: Calendar, variant: 'info' } },
        { label: 'Neutral (Por Defecto)', props: { icon: Calendar, variant: 'neutral' } },
        { label: 'Ghost (Transparente)', props: { icon: Calendar, variant: 'ghost' } },
      ],
    },
    {
      title: 'Estilos de Presentación (design: soft vs filled) y strokeWidth',
      items: [
        { label: 'Soft (Por defecto)', props: { icon: Calendar, variant: 'primary', design: 'soft' } },
        { label: 'Filled Primary', props: { icon: Calendar, variant: 'primary', design: 'filled' } },
        { label: 'Filled Success', props: { icon: Calendar, variant: 'success', design: 'filled' } },
        { label: 'Filled Warning', props: { icon: Calendar, variant: 'warning', design: 'filled' } },
        { label: 'Filled Error', props: { icon: Calendar, variant: 'error', design: 'filled' } },
        { label: 'Filled Info', props: { icon: Calendar, variant: 'info', design: 'filled' } },
        { label: 'Check Compacto (xs + stroke 3)', props: { icon: Check, variant: 'success', design: 'filled', size: 'xs', radius: 'full', iconSize: 14, strokeWidth: 3 } },
        { label: 'X Compacto (xs + stroke 3)', props: { icon: X, variant: 'error', design: 'filled', size: 'xs', radius: 'full', iconSize: 14, strokeWidth: 3 } },
      ],
    },
    {
      title: 'Tamaños de Contenedor (size)',
      items: [
        { label: 'Extra Pequeño (xs)', props: { icon: Calendar, size: 'xs' } },
        { label: 'Pequeño (sm)', props: { icon: Calendar, size: 'sm' } },
        { label: 'Medio (md)', props: { icon: Calendar, size: 'md' } },
        { label: 'Grande (lg)', props: { icon: Calendar, size: 'lg' } },
        { label: 'Extra Grande (xl)', props: { icon: Calendar, size: 'xl' } },
      ],
    },
    {
      title: 'Bordes Redondeados (radius)',
      items: [
        { label: 'None', props: { icon: Calendar, radius: 'none' } },
        { label: 'Small (sm)', props: { icon: Calendar, radius: 'sm' } },
        { label: 'Medium (md)', props: { icon: Calendar, radius: 'md' } },
        { label: 'Large (lg)', props: { icon: Calendar, radius: 'lg' } },
        { label: 'Full / Circular', props: { icon: Calendar, radius: 'full' } },
      ],
    },
  ],
}
