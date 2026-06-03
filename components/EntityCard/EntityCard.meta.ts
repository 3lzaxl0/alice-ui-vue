import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const entityCardMeta: ComponentDoc = {
  name: 'AliceEntityCard',
  description: 'Una tarjeta de información estructurada premium para representar entidades de negocio (ej. Órdenes, Actas, Solicitudes). Soporta cabeceras, subtítulos, badges de estado, listas clave-valor de metadatos, detalles con iconos y capas de superposición (overlays) para estados especiales como anulados o bloqueados.',
  category: 'Presentación',
  props: [
    { name: 'title', type: 'string', default: '""', description: 'Título principal de la entidad.' },
    { name: 'subtitle', type: 'string', default: 'undefined', description: 'Subtítulo (ej. ID o fecha de creación).' },
    { name: 'badgeLabel', type: 'string', default: 'undefined', description: 'Texto del badge de estado principal.' },
    { name: 'badgeVariant', type: 'string', default: '"default"', description: 'Color semántico o personalizado de la etiqueta de estado.' },
    { name: 'metadata', type: 'MetadataItem[]', default: '[]', description: 'Lista clave-valor para datos principales (ej. CECO, Responsable).' },
    { name: 'infoItems', type: 'InfoItem[]', default: '[]', description: 'Detalles secundarios con iconos alineados (ej. Usuario solicitante).' },
    { name: 'selectable', type: 'boolean', default: 'false', description: 'Si es verdadero, activa cursor pointer, transiciones y efectos hover.' },
    { name: 'active', type: 'boolean', default: 'false', description: 'Aplica estilos visuales activos destacando los bordes con el color primario.' },
    { name: 'overlayLabel', type: 'string', default: 'undefined', description: 'Texto para un cartel de overlay absoluto sobre la tarjeta.' },
    { name: 'overlayVariant', type: '"error" | "warning" | "info" | "success" | "default"', default: '"default"', description: 'Color de fondo del overlay.' }
  ],
  demoOptions: [
    { key: 'title', label: 'Title text', type: 'text', value: 'Acta de Entrega #2409' },
    { key: 'subtitle', label: 'Subtitle', type: 'text', value: 'Creado el 03/06/2026' },
    { key: 'badgeLabel', label: 'Badge Label', type: 'text', value: 'Aprobado' },
    { key: 'badgeVariant', label: 'Badge Color', type: 'select', options: ['default', 'success', 'warning', 'error', 'info', 'indigo', 'purple'], value: 'success' },
    { key: 'selectable', label: 'Selectable', type: 'boolean', value: true },
    { key: 'active', label: 'Is Active', type: 'boolean', value: false },
    { key: 'overlayLabel', label: 'Overlay Label', type: 'text', value: '' },
    { key: 'overlayVariant', label: 'Overlay Variant', type: 'select', options: ['default', 'success', 'warning', 'error', 'info'], value: 'default' }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    title="${opts.title || 'Acta de Entrega #2409'}"`)
    if (opts.subtitle) attrs.push(`    subtitle="${opts.subtitle}"`)
    if (opts.badgeLabel) attrs.push(`    badge-label="${opts.badgeLabel}"`)
    if (opts.badgeVariant && opts.badgeVariant !== 'default') attrs.push(`    badge-variant="${opts.badgeVariant}"`)
    if (opts.selectable) attrs.push(`    :selectable="true"`)
    if (opts.active) attrs.push(`    :active="true"`)
    if (opts.overlayLabel) {
      attrs.push(`    overlay-label="${opts.overlayLabel}"`)
      if (opts.overlayVariant && opts.overlayVariant !== 'default') attrs.push(`    overlay-variant="${opts.overlayVariant}"`)
    }

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceEntityCard } from '@shared/alice-ui'
import { User, ClipboardList } from 'lucide-vue-next'

const mockMetadata = [
  { label: 'CECO', value: '10045 - Finanzas' },
  { label: 'Centro Prod.', value: 'Planta Principal' }
]

const mockInfoItems = [
  { icon: User, label: 'Responsable', value: 'Alberto Alexander' },
  { icon: ClipboardList, label: 'Tipo Trámite', value: 'Entrega de Equipos' }
]
</script>

<template>
  <AliceEntityCard${attrsStr}    :metadata="mockMetadata"
    :info-items="mockInfoItems"
  />
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados de la Tarjeta de Entidad',
      wrapInCard: true,
      items: [
        {
          label: 'Ficha de Negocio Básica (Selectable)',
          props: {
            title: 'Ficha de Solicitud #100',
            subtitle: 'Enviado hoy',
            badgeLabel: 'Pendiente',
            badgeVariant: 'warning',
            selectable: true,
            active: false
          }
        },
        {
          label: 'Ficha en Estado Activo / Seleccionado',
          props: {
            title: 'Ficha de Solicitud #101',
            subtitle: 'Enviado ayer',
            badgeLabel: 'En Revisión',
            badgeVariant: 'info',
            selectable: true,
            active: true
          }
        },
        {
          label: 'Ficha Anulada o Bloqueada (Overlay)',
          props: {
            title: 'Ficha de Solicitud #102',
            subtitle: 'Creado el 01/06/2026',
            badgeLabel: 'Rechazado',
            badgeVariant: 'error',
            selectable: false,
            active: false,
            overlayLabel: 'ANULADO',
            overlayVariant: 'error'
          }
        }
      ]
    }
  ]
}
