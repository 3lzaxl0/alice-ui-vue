import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const underConstructionMeta: ComponentDoc = {
  name: 'AliceUnderConstruction',
  description: 'Un layout premium de marcador de posición (placeholder) para páginas o secciones en construcción. Cuenta con un icono animado, título configurable, mensaje descriptivo, slots de personalización y soporte para acciones secundarias.',
  category: 'Layout',
  props: [
    { name: 'title', type: 'string', default: '"En Construcción"', description: 'Título principal de la vista.' },
    { name: 'message', type: 'string', default: '"¡Próximamente!"', description: 'Mensaje descriptivo secundario.' }
  ],
  demoOptions: [
    { key: 'title', label: 'Title text', type: 'text', value: 'Sección en Desarrollo' },
    { key: 'message', label: 'Description message', type: 'text', value: 'Estamos trabajando en nuevas funciones para este módulo. ¡Vuelve pronto!' }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.title) attrs.push(`    title="${opts.title}"`)
    if (opts.message) attrs.push(`    message="${opts.message}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceUnderConstruction, AliceButton } from '@shared/alice-ui'
</script>

<template>
  <AliceUnderConstruction${attrsStr}>
    <template #action>
      <AliceButton size="md" variant="primary" class="mt-6">Volver al Inicio</AliceButton>
    </template>
  </AliceUnderConstruction>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados del Layout de Construcción',
      wrapInCard: false,
      items: [
        {
          label: 'Diseño de Marcador de Posición Estándar',
          props: {
            title: 'Módulo en Mantenimiento',
            message: 'Estamos realizando ajustes técnicos para mejorar tu experiencia. Disculpa las molestias.'
          }
        }
      ]
    }
  ]
}
