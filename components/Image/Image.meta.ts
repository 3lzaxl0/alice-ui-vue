import type { ComponentDoc } from '../../types'

export const imageMeta: ComponentDoc = {
  name: 'AliceImage',
  description:
    'Componente de imagen inteligente. Cuenta con precarga asíncrona optimizada para evitar parpadeos visuales (FOUC), indicadores de carga personalizables (skeleton/spinner), un menú contextual integrado para copiar y descargar la imagen, y manejo avanzado de errores con slot de fallback.',
  category: 'Presentación',
  props: [
    { name: 'src', type: 'string | null | undefined', default: 'undefined', description: 'Dirección URL o base64 del origen de la imagen.' },
    { name: 'alt', type: 'string', default: "''", description: 'Texto alternativo para accesibilidad e SEO.' },
    { name: 'aspect', type: "'square' | 'video' | 'auto'", default: "'square'", description: 'Relación de aspecto o proporción de caja para la imagen.' },
    { name: 'type', type: "'skeleton' | 'spinner'", default: "'skeleton'", description: 'Tipo de indicador visual mostrado durante la carga.' },
    { name: 'objectFit', type: "'cover' | 'contain' | 'fill'", default: "'cover'", description: 'Ajuste del contenido de la imagen dentro de su caja contenedora.' },
    { name: 'transition', type: 'boolean', default: 'true', description: 'Habilita una transición suave de desvanecimiento (fade-in) una vez precargada la imagen.' }
  ],
  demoOptions: [
    { key: 'src', label: 'URL de Imagen', type: 'text', value: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&auto=format&fit=crop&q=80' },
    { key: 'alt', label: 'Texto Alternativo', type: 'text', value: 'Gradiente Abstracto' },
    { key: 'aspect', label: 'Proporción (Aspect)', type: 'select', options: ['square', 'video', 'auto'], value: 'square' },
    { key: 'type', label: 'Cargador (Loading type)', type: 'select', options: ['skeleton', 'spinner'], value: 'skeleton' },
    { key: 'objectFit', label: 'Ajuste (Object Fit)', type: 'select', options: ['cover', 'contain', 'fill'], value: 'cover' },
    { key: 'transition', label: 'Animación Entrada', type: 'boolean', value: true }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`  src="${opts.src || ''}"`)
    if (opts.alt) attrs.push(`  alt="${opts.alt}"`)
    if (opts.aspect && opts.aspect !== 'square') attrs.push(`  aspect="${opts.aspect}"`)
    if (opts.type && opts.type !== 'skeleton') attrs.push(`  type="${opts.type}"`)
    if (opts.objectFit && opts.objectFit !== 'cover') attrs.push(`  object-fit="${opts.objectFit}"`)
    if (opts.transition === false) attrs.push(`  :transition="false"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { AliceImage } from '@shared/alice-ui'
</script>

<template>
  <AliceImage${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados de Carga y Relación de Aspecto',
      wrapInCard: false,
      items: [
        {
          label: 'Galería de Imágenes',
          props: {},
        },
      ],
    },
  ],
}
