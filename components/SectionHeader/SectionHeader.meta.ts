import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const sectionHeaderMeta: ComponentDoc = {
  name: 'AliceSectionHeader',
  description: 'Un encabezado de sección premium con soporte de iconos personalizados y variantes visuales de color semánticas. Ideal para estructurar vistas de formularios o módulos de datos.',
  category: 'Presentación',
  props: [
    { name: 'title', type: 'string', default: '""', description: 'Título principal de la sección.' },
    { name: 'icon', type: 'Component', default: 'undefined', description: 'Componente de icono de Lucide a renderizar.' },
    { name: 'variant', type: '"primary" | "success" | "warning" | "error" | "info" | "default"', default: '"primary"', description: 'Color semántico del contenedor del icono.' }
  ],
  demoOptions: [
    { key: 'title', label: 'Title text', type: 'text', value: 'Datos de la Empresa' },
    { key: 'variant', label: 'Color Variant', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info', 'default'], value: 'primary' }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    title="${opts.title || 'Datos de la Empresa'}"`)
    if (opts.variant && opts.variant !== 'primary') attrs.push(`    variant="${opts.variant}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceSectionHeader } from '@shared/alice-ui'
import { Building2 } from 'lucide-vue-next'
</script>

<template>
  <AliceSectionHeader
    :icon="Building2"${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variaciones Semánticas (Colors)',
      wrapInCard: true,
      items: [
        {
          label: 'Default',
          props: { title: 'Parámetros Generales', variant: 'default' }
        },
        {
          label: 'Primary',
          props: { title: 'Información de Contacto', variant: 'primary' }
        },
        {
          label: 'Success',
          props: { title: 'Aprobaciones de Compra', variant: 'success' }
        },
        {
          label: 'Warning',
          props: { title: 'Alertas del Sistema', variant: 'warning' }
        },
        {
          label: 'Info',
          props: { title: 'Detalles de la Operación', variant: 'info' }
        },
        {
          label: 'Error',
          props: { title: 'Errores de Sincronización', variant: 'error' }
        }
      ]
    }
  ]
}
