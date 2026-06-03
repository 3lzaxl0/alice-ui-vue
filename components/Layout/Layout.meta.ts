import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const layoutMeta: ComponentDoc = {
  name: 'AliceLayout',
  description: 'Layout estructural responsivo basado en CSS Grid de 3x3. Distribuye el contenido en cinco zonas mediante slots (#top, #left, #center, #right, #bottom) adaptándose automáticamente en resoluciones móviles y pantallas de escritorio.',
  category: 'Layout',
  props: [
    { name: 'leftWidth', type: 'string', default: '260px', description: 'Ancho del panel lateral izquierdo en pantallas de escritorio.' },
    { name: 'rightWidth', type: 'string', default: '260px', description: 'Ancho del panel lateral derecho en pantallas de escritorio.' },
    { name: 'topHeight', type: 'string', default: 'auto', description: 'Alto del panel superior (cabecera).' },
    { name: 'bottomHeight', type: 'string', default: 'auto', description: 'Alto del panel inferior (pie de página).' },
    { name: 'gap', type: 'string', default: '1rem', description: 'Espaciado o gap CSS entre las diferentes zonas del grid.' },
    { name: 'padding', type: 'string', default: '0', description: 'Padding interno general alrededor de toda la grilla.' },
    { name: 'scrollableCenter', type: 'boolean', default: 'true', description: 'Si es true, el panel central (#center) maneja scroll independiente.' }
  ],
  demoOptions: [
    { key: 'leftWidth', label: 'Ancho Izquierdo', type: 'select', options: ['200px', '260px', '300px'], value: '200px' },
    { key: 'rightWidth', label: 'Ancho Derecho', type: 'select', options: ['200px', '260px', '300px'], value: '200px' },
    { key: 'gap', label: 'Espaciado (Gap)', type: 'select', options: ['0.5rem', '1rem', '1.5rem'], value: '1rem' },
    { key: 'scrollableCenter', label: 'Scroll Central', type: 'boolean', value: true }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.leftWidth && opts.leftWidth !== '260px') attrs.push(`    left-width="${opts.leftWidth}"`)
    if (opts.rightWidth && opts.rightWidth !== '260px') attrs.push(`    right-width="${opts.rightWidth}"`)
    if (opts.gap && opts.gap !== '1rem') attrs.push(`    gap="${opts.gap}"`)
    if (opts.scrollableCenter === false) attrs.push(`    :scrollable-center="false"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '

    return `<script setup lang="ts">
import { AliceLayout, AliceCard, AliceText } from '@shared/alice-ui'
</script>

<template>
  <AliceLayout${attrsStr}>
    <!-- Cabecera -->
    <template #top>
      <AliceCard radius="md" shadow="none" class="bg-primary-50 dark:bg-primary-950/20 border-primary-200">
        <AliceText weight="semibold" align="center">Cabecera Superior (#top)</AliceText>
      </AliceCard>
    </template>

    <!-- Lateral Izquierdo -->
    <template #left>
      <AliceCard radius="md" shadow="none" class="bg-gray-50 dark:bg-slate-800/40">
        <AliceText variant="caption" color="muted">Lateral Izquierdo (#left)</AliceText>
      </AliceCard>
    </template>

    <!-- Contenido Central (Default Slot) -->
    <AliceCard radius="md" shadow="sm" title="Contenido Principal">
      <AliceText variant="body">
        Este es el espacio central principal del layout (#center).
      </AliceText>
    </AliceCard>

    <!-- Lateral Derecho -->
    <template #right>
      <AliceCard radius="md" shadow="none" class="bg-gray-50 dark:bg-slate-800/40">
        <AliceText variant="caption" color="muted">Lateral Derecho (#right)</AliceText>
      </AliceCard>
    </template>

    <!-- Footer -->
    <template #bottom>
      <AliceCard radius="md" shadow="none" class="bg-gray-100 dark:bg-slate-900/40 border-none">
        <AliceText variant="caption" align="center" color="muted">Footer Inferior (#bottom)</AliceText>
      </AliceCard>
    </template>
  </AliceLayout>
</template>`
  },
  showcaseSections: [
    {
      title: 'Ejemplos de Estructuración de Grilla',
      wrapInCard: false,
      items: [
        {
          label: 'Diseño Completo (3 columnas, header y footer)',
          props: {
            leftWidth: '180px',
            rightWidth: '180px',
            gap: '0.75rem'
          }
        }
      ]
    }
  ]
}
