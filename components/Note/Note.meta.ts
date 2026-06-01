import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const noteMeta: ComponentDoc = {
  name: 'AliceNote',
  description: 'Un bloque de cita o nota destacada para mostrar advertencias, consejos o información importante en el flujo del texto. Admite variaciones de tamaños, bordes de acento izquierdo y sombreado decorativo.',
  category: 'Presentación',
  props: [
    { name: 'variant', type: '"info" | "warning" | "success" | "danger" | "neutral"', default: '"warning"', description: 'Estilo de color semántico de la nota.' },
    { name: 'content', type: 'string', default: 'undefined', description: 'Contenido de texto de la nota (se puede usar también mediante el slot por defecto).' },
    { name: 'italic', type: 'boolean', default: 'false', description: 'Aplica tipografía en cursiva al texto de la nota.' },
    { name: 'showQuotes', type: 'boolean', default: 'true', description: 'Muestra comillas tipográficas de apertura y cierre automáticamente alrededor del contenido.' },
    { name: 'size', type: '"sm" | "md" | "lg"', default: '"sm"', description: 'Controla el tamaño de espaciado interno y el tamaño de la fuente.' },
    { name: 'shadow', type: 'boolean', default: 'false', description: 'Aplica una sombra suave debajo del contenedor de la nota.' },
    { name: 'border', type: '"sm" | "md" | "lg"', default: '"sm"', description: 'Grosor de la línea de borde de acento en el extremo izquierdo.' },
  ],
  demoOptions: [
    { key: 'content', label: 'Content Text', type: 'text', value: 'Esta es una nota informativa premium que resalta en el contenido.' },
    { key: 'variant', label: 'Variant', type: 'select', options: ['info', 'warning', 'success', 'danger', 'neutral'], value: 'info' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    { key: 'border', label: 'Left Border', type: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    { key: 'italic', label: 'Italic Text', type: 'boolean', value: false },
    { key: 'showQuotes', label: 'Show Quotes', type: 'boolean', value: false },
    { key: 'shadow', label: 'Shadow Effect', type: 'boolean', value: true },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.variant && opts.variant !== 'warning') attrs.push(`    variant="${opts.variant}"`)
    if (opts.size && opts.size !== 'sm') attrs.push(`    size="${opts.size}"`)
    if (opts.border && opts.border !== 'sm') attrs.push(`    border="${opts.border}"`)
    if (opts.italic) attrs.push('    :italic="true"')
    if (opts.showQuotes === false) attrs.push('    :show-quotes="false"')
    if (opts.shadow) attrs.push('    :shadow="true"')

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceNote } from '@shared/alice-ui'
</script>

<template>
  <AliceNote${attrsStr}>
    ${opts.content || 'Este es el texto del bloque de notas.'}
  </AliceNote>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes Semánticas de Color',
      wrapInCard: true,
      items: [
        { label: 'Información (Info)', props: { variant: 'info', showQuotes: false, content: 'Nota de Información: Los servidores se reinician a medianoche.' } },
        { label: 'Advertencia (Warning)', props: { variant: 'warning', showQuotes: false, content: 'Advertencia: Guardar los cambios antes de salir.' } },
        { label: 'Éxito (Success)', props: { variant: 'success', showQuotes: false, content: 'Éxito: Tu perfil ha sido guardado correctamente.' } },
        { label: 'Peligro/Error (Danger)', props: { variant: 'danger', showQuotes: false, content: 'Error: No se pudo conectar a la base de datos.' } },
        { label: 'Neutral', props: { variant: 'neutral', showQuotes: false, content: 'Nota Neutral: Información complementaria sin acento.' } },
      ],
    },
    {
      title: 'Tamaños y Acabados de Bordes',
      wrapInCard: true,
      items: [
        { label: 'Tamaño Pequeño (sm) & Borde Delgado', props: { size: 'sm', border: 'sm', content: 'Contenido compacto con borde estándar.' } },
        { label: 'Tamaño Mediano (md) & Borde Medio', props: { size: 'md', border: 'md', content: 'Tamaño ideal para descripciones del sistema.' } },
        { label: 'Tamaño Grande (lg) & Borde Ancho con Sombra', props: { size: 'lg', border: 'lg', shadow: true, content: 'Cita destacada con sombra sutil y borde ancho.' } },
      ],
    },
  ],
}
