import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const flexMeta: ComponentDoc = {
  name: 'AliceFlex',
  description: 'Un contenedor flexible (Flexbox) altamente parametrizable que permite alinear, distribuir y espaciar elementos hijos de forma responsiva sin escribir clases CSS personalizadas.',
  category: 'Layout',
  props: [
    { name: 'direction', type: '"row" | "col" | "row-reverse" | "col-reverse"', default: '"row"', description: 'Dirección del flujo del contenedor flexible.' },
    { name: 'justify', type: '"start" | "center" | "end" | "between" | "around" | "evenly"', default: '"start"', description: 'Alineación horizontal de los elementos hijos en el eje principal.' },
    { name: 'align', type: '"start" | "center" | "end" | "stretch" | "baseline"', default: '"stretch"', description: 'Alineación vertical de los elementos hijos en el eje cruzado.' },
    { name: 'gap', type: '"none" | "xs" | "sm" | "md" | "lg" | "xl"', default: '"none"', description: 'Espacio (gap) de separación uniforme entre los elementos hijos.' },
    { name: 'wrap', type: 'boolean', default: 'false', description: 'Permite que los elementos hijos se envuelvan en múltiples líneas si no hay espacio.' },
    { name: 'inline', type: 'boolean', default: 'false', description: 'Usa inline-flex en lugar de flex en el contenedor.' },
    { name: 'expanded', type: 'boolean', default: 'false', description: 'Fuerza al contenedor a ocupar todo el ancho disponible (w-full).' }
  ],
  demoOptions: [
    { key: 'direction', label: 'Dirección', type: 'select', options: ['row', 'col', 'row-reverse', 'col-reverse'], value: 'row' },
    { key: 'justify', label: 'Distribución (Justify)', type: 'select', options: ['start', 'center', 'end', 'between', 'around', 'evenly'], value: 'start' },
    { key: 'align', label: 'Alineación (Align)', type: 'select', options: ['start', 'center', 'end', 'stretch', 'baseline'], value: 'center' },
    { key: 'gap', label: 'Espaciado (Gap)', type: 'select', options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'], value: 'md' },
    { key: 'wrap', label: 'Envolver (Wrap)', type: 'boolean', value: false },
    { key: 'inline', label: 'Línea (Inline)', type: 'boolean', value: false },
    { key: 'expanded', label: 'Expandido (Width)', type: 'boolean', value: true }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.direction && opts.direction !== 'row') attrs.push(`    direction="${opts.direction}"`)
    if (opts.justify && opts.justify !== 'start') attrs.push(`    justify="${opts.justify}"`)
    if (opts.align && opts.align !== 'stretch') attrs.push(`    align="${opts.align}"`)
    if (opts.gap && opts.gap !== 'none') attrs.push(`    gap="${opts.gap}"`)
    if (opts.wrap) attrs.push(`    :wrap="true"`)
    if (opts.inline) attrs.push(`    :inline="true"`)
    if (opts.expanded) attrs.push(`    :expanded="true"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceFlex, AliceNote } from '@shared/alice-ui'
</script>

<template>
  <AliceFlex${attrsStr}>
    <AliceNote variant="info">Caja 1</AliceNote>
    <AliceNote variant="success">Caja 2</AliceNote>
    <AliceNote variant="warning">Caja 3</AliceNote>
  </AliceFlex>
</template>`
  },
  showcaseSections: [
    {
      title: 'Ejemplos de Flexibilidad',
      wrapInCard: true,
      items: [
        {
          label: 'Fila Horizontal con Gap Medio (Fila)',
          props: {
            direction: 'row',
            gap: 'md',
            justify: 'start',
            align: 'center',
            expanded: true
          }
        },
        {
          label: 'Columna Vertical Espaciada (Columna)',
          props: {
            direction: 'col',
            gap: 'sm',
            justify: 'start',
            align: 'stretch',
            expanded: true
          }
        },
        {
          label: 'Distribución Justify Between',
          props: {
            direction: 'row',
            gap: 'lg',
            justify: 'between',
            align: 'center',
            expanded: true
          }
        }
      ]
    }
  ]
}
