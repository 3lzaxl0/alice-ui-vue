import type { ComponentDoc } from '../../types'

export const activityItemMeta: ComponentDoc = {
  name: 'AliceActivityItem',
  description: 'Un elemento de actividad o registro (activity/log item) premium para feeds, listas de transacciones o líneas de tiempo. Soporta iconos, títulos, subtítulos, etiquetas de estado (badges), montos destacados y comportamiento interactivo.',
  category: 'Presentación',
  props: [
    { name: 'title', type: 'string', default: 'undefined', description: 'Título de la actividad.' },
    { name: 'subtitle', type: 'string', default: 'undefined', description: 'Subtítulo o marca de tiempo para la actividad.' },
    { name: 'icon', type: 'Component', default: 'undefined', description: 'Componente de icono de Lucide a renderizar a la izquierda.' },
    { name: 'badgeLabel', type: 'string', default: 'undefined', description: 'Texto de la etiqueta de estado/badge.' },
    { name: 'badgeVariant', type: '"success" | "warning" | "error" | "info" | "default" | "indigo" | "purple" | "pink" | "cyan" | "emerald" | "amber" | "blue" | "violet" | "teal"', default: '"default"', description: 'Variante de color de la etiqueta de estado (badge).' },
    { name: 'amount', type: 'string | number', default: 'undefined', description: 'Monto, valor o texto alineado a la derecha.' },
    { name: 'amountClass', type: 'string', default: 'undefined', description: 'Clases CSS personalizadas para el estilo del monto.' },
    { name: 'variant', type: '"success" | "error" | "info" | "warning" | "default"', default: '"default"', description: 'Variante visual para el contenedor del icono y el monto.' },
    { name: 'interactive', type: 'boolean', default: 'false', description: 'Si es verdadero, añade efectos hover/active y cursor pointer.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Estado de carga (opacidad y deshabilitación de clicks).' },
    { name: 'divider', type: 'boolean', default: 'false', description: 'Muestra un borde divisor en la parte inferior.' },
    { name: 'truncate', type: 'boolean', default: 'true', description: 'Trunca el título y subtítulo a una sola línea; en false permite múltiples líneas.' }
  ],
  demoOptions: [
    { key: 'title', label: 'Title', type: 'text', value: 'Pago de Factura' },
    { key: 'subtitle', label: 'Subtitle', type: 'text', value: 'Hace 5 minutos' },
    { key: 'variant', label: 'Color Variant', type: 'select', options: ['default', 'success', 'error', 'info', 'warning'], value: 'success' },
    { key: 'badgeLabel', label: 'Badge Label', type: 'text', value: 'Completado' },
    { key: 'badgeVariant', label: 'Badge Variant', type: 'select', options: ['default', 'success', 'error', 'info', 'warning', 'indigo', 'purple'], value: 'success' },
    { key: 'amount', label: 'Amount', type: 'text', value: '+ S/ 2,100' },
    { key: 'interactive', label: 'Interactive', type: 'boolean', value: true },
    { key: 'loading', label: 'Loading', type: 'boolean', value: false },
    { key: 'divider', label: 'Divider', type: 'boolean', value: false }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    title="${opts.title || 'Pago de Factura'}"`)
    if (opts.subtitle) attrs.push(`    subtitle="${opts.subtitle}"`)
    if (opts.variant && opts.variant !== 'default') attrs.push(`    variant="${opts.variant}"`)
    if (opts.badgeLabel) attrs.push(`    badge-label="${opts.badgeLabel}"`)
    if (opts.badgeVariant && opts.badgeVariant !== 'default') attrs.push(`    badge-variant="${opts.badgeVariant}"`)
    if (opts.amount) attrs.push(`    amount="${opts.amount}"`)
    if (opts.interactive) attrs.push(`    :interactive="true"`)
    if (opts.loading) attrs.push(`    :loading="true"`)
    if (opts.divider) attrs.push(`    :divider="true"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceActivityItem } from '@shared/alice-ui'
import { CheckCircle2 } from 'lucide-vue-next'
</script>

<template>
  <AliceActivityItem
    :icon="CheckCircle2"${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variaciones de Estado y Estilo',
      wrapInCard: true,
      items: [
        {
          label: 'Transacción Exitosa',
          props: {
            title: 'Depósito Recibido',
            subtitle: 'Hoy a las 10:30 AM • Banco Alice',
            amount: '+$450.00',
            variant: 'success',
            badgeLabel: 'Completado',
            badgeVariant: 'success',
            interactive: true
          }
        },
        {
          label: 'Error o Rechazo',
          props: {
            title: 'Retiro Fallido',
            subtitle: 'Ayer • Fondos Insuficientes',
            amount: '-$120.00',
            variant: 'error',
            badgeLabel: 'Rechazado',
            badgeVariant: 'error',
            interactive: true
          }
        },
        {
          label: 'Advertencia o Pendiente',
          props: {
            title: 'Pago Pendiente',
            subtitle: 'Vence en 2 días • Enlace enviado',
            amount: '$85.00',
            variant: 'warning',
            badgeLabel: 'Pendiente',
            badgeVariant: 'warning',
            interactive: true
          }
        },
        {
          label: 'Informativo',
          props: {
            title: 'Nueva Sesión Iniciada',
            subtitle: 'Desde Chrome en Windows 11 • IP: 192.168.1.1',
            variant: 'info',
            badgeLabel: 'Seguridad',
            badgeVariant: 'info',
            interactive: true
          }
        }
      ]
    },
    {
      title: 'Texto Multilínea (truncate: false)',
      wrapInCard: true,
      items: [
        {
          label: 'Truncado por defecto (truncate: true)',
          props: {
            title: 'Observación operativa extensa registrada durante el turno de producción nocturno en línea principal',
            subtitle: 'Hoy 08:15 • Turno Mañana',
            variant: 'warning',
            badgeLabel: 'Truncado',
            badgeVariant: 'warning',
            truncate: true,
          },
        },
        {
          label: 'Multilínea completo (truncate: false)',
          props: {
            title: 'Observación operativa extensa registrada durante el turno de producción nocturno en línea principal sin recorte de texto',
            subtitle: 'Hoy 08:15 • Turno Mañana • Verificado por supervisión de planta',
            variant: 'warning',
            badgeLabel: 'Multilínea',
            badgeVariant: 'warning',
            truncate: false,
          },
        },
      ],
    },
    {
      title: 'Estados de Carga y Visualización de Lista (con Dividers)',
      wrapInCard: true,
      items: [
        {
          label: 'Item en Estado de Carga (Loading)',
          props: {
            title: 'Procesando transferencia...',
            subtitle: 'En cola de ejecución',
            amount: '$1,000.00',
            loading: true
          }
        },
        {
          label: 'Lista de Actividades Combinadas',
          props: {
            title: 'Suscripción Premium Renovada',
            subtitle: 'Renovación automática anual',
            amount: '-$99.00',
            variant: 'default',
            divider: true
          }
        }
      ]
    }
  ]
}
