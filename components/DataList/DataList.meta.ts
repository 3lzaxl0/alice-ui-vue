import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const dataListMeta: ComponentDoc = {
  name: 'AliceDataList',
  description: 'Un componente premium de lista clave-valor estructurada para resumir metadatos o atributos de una entidad. Soporta filas alternas (cebreado), alineación flexible, encogimiento automático de etiquetas o valores, estados resaltados y personalización mediante iconos o slots.',
  category: 'Visualización',
  props: [
    { name: 'items', type: 'DataListItem[]', default: '[]', description: 'Arreglo de elementos clave-valor con soporte para etiquetas, valores, iconos y clases de resaltado.' },
    { name: 'alternateRows', type: 'boolean', default: 'true', description: 'Aplica fondo alterno (cebreado) a las filas pares de la lista.' },
    { name: 'shrinkSide', type: '"label" | "value" | "none"', default: '"value"', description: 'Define qué columna se encoge (truncate) primero cuando no hay suficiente espacio horizontal.' }
  ],
  demoOptions: [
    { key: 'alternateRows', label: 'Filas Alternas', type: 'boolean', value: true },
    { key: 'shrinkSide', label: 'Columna a Encoger', type: 'select', options: ['label', 'value', 'none'], value: 'value' }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (!opts.alternateRows) attrs.push(`    :alternate-rows="false"`)
    if (opts.shrinkSide && opts.shrinkSide !== 'value') attrs.push(`    shrink-side="${opts.shrinkSide}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceDataList } from '@shared/alice-ui'
import { Tag, Calendar, User } from 'lucide-vue-next'

const mockItems = [
  { label: 'Categoría', value: 'Electrónicos', icon: Tag },
  { label: 'Fecha Solicitud', value: '03 de Junio, 2026', icon: Calendar },
  { label: 'Responsable', value: 'María Fernanda Ruiz', icon: User, highlight: true }
]
</script>

<template>
  <AliceDataList${attrsStr}    :items="mockItems"
  />
</template>`
  },
  showcaseSections: [
    {
      title: 'Variaciones de Diseño',
      wrapInCard: true,
      items: [
        {
          label: 'Lista de Atributos Básicos',
          props: {
            alternateRows: true,
            shrinkSide: 'value'
          }
        },
        {
          label: 'Lista sin Filas Cebreadas',
          props: {
            alternateRows: false,
            shrinkSide: 'value'
          }
        }
      ]
    }
  ]
}
