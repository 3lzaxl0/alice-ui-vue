import type { ComponentDoc } from '../../types'

export const gridMeta: ComponentDoc = {
  name: 'AliceGrid',
  description: 'Un contenedor de rejilla bidimensional (CSS Grid) responsivo para estructurar vistas complejas y dashboards mediante columnas, alineaciones y espacios adaptativos.',
  category: 'Layout',
  props: [
    { name: 'cols', type: 'string | number', default: '1', description: 'Número de columnas por defecto (1 a 12).' },
    { name: 'smCols', type: 'string | number', default: 'undefined', description: 'Número de columnas en pantallas pequeñas (sm).' },
    { name: 'mdCols', type: 'string | number', default: 'undefined', description: 'Número de columnas en pantallas medianas (md).' },
    { name: 'lgCols', type: 'string | number', default: 'undefined', description: 'Número de columnas en pantallas grandes (lg).' },
    { name: 'xlCols', type: 'string | number', default: 'undefined', description: 'Número de columnas en pantallas extra grandes (xl).' },
    { name: 'gap', type: '"none" | "xs" | "sm" | "md" | "lg" | "xl"', default: '"md"', description: 'Espaciado uniforme entre filas y columnas.' },
    { name: 'itemsAlign', type: '"start" | "center" | "end" | "stretch"', default: '"stretch"', description: 'Alineación vertical de los elementos dentro de la celda de la rejilla.' },
    { name: 'autoFitMin', type: 'string', default: 'undefined', description: 'Si se define (ej. "280px"), genera una rejilla auto-ajustable basada en un ancho mínimo, ignorando los props cols.' }
  ],
  demoOptions: [
    { key: 'cols', label: 'Columnas (Móvil)', type: 'select', options: ['1', '2', '3', '4'], value: '1' },
    { key: 'mdCols', label: 'Columnas (Medium)', type: 'select', options: ['1', '2', '3', '4', '6'], value: '2' },
    { key: 'lgCols', label: 'Columnas (Large)', type: 'select', options: ['1', '2', '3', '4', '6', '12'], value: '3' },
    { key: 'gap', label: 'Espaciado (Gap)', type: 'select', options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'], value: 'md' },
    { key: 'itemsAlign', label: 'Alineación vertical', type: 'select', options: ['start', 'center', 'end', 'stretch'], value: 'stretch' },
    { key: 'autoFitMin', label: 'Auto Fit (Ancho Min)', type: 'text', value: '' }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.cols && opts.cols !== '1') attrs.push(`    :cols="${opts.cols}"`)
    if (opts.mdCols) attrs.push(`    :md-cols="${opts.mdCols}"`)
    if (opts.lgCols) attrs.push(`    :lg-cols="${opts.lgCols}"`)
    if (opts.gap && opts.gap !== 'md') attrs.push(`    gap="${opts.gap}"`)
    if (opts.itemsAlign && opts.itemsAlign !== 'stretch') attrs.push(`    items-align="${opts.itemsAlign}"`)
    if (opts.autoFitMin) attrs.push(`    auto-fit-min="${opts.autoFitMin}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceGrid, AliceGridItem, AliceCard, AliceText } from '@shared/alice-ui'
</script>

<template>
  <AliceGrid${attrsStr}>
    <AliceGridItem>
      <AliceCard radius="md">
        <AliceText>Tarjeta 1</AliceText>
      </AliceCard>
    </AliceGridItem>
    <AliceGridItem>
      <AliceCard radius="md">
        <AliceText>Tarjeta 2</AliceText>
      </AliceCard>
    </AliceGridItem>
    <AliceGridItem>
      <AliceCard radius="md">
        <AliceText>Tarjeta 3</AliceText>
      </AliceCard>
    </AliceGridItem>
  </AliceGrid>
</template>`
  },
  showcaseSections: [
    {
      title: 'Ejemplos de Rejilla',
      wrapInCard: true,
      items: [
        {
          label: 'Grid Responsiva Tradicional (1 col -> 2 md -> 3 lg)',
          props: {
            cols: 1,
            mdCols: 2,
            lgCols: 3,
            gap: 'md'
          }
        },
        {
          label: 'Grid Auto-ajustable con Min-Width (auto-fit)',
          props: {
            autoFitMin: '200px',
            gap: 'lg'
          }
        }
      ]
    }
  ]
}
