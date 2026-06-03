import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const welcomeItemMeta: ComponentDoc = {
  name: 'AliceWelcomeItem',
  description: 'Una tarjeta de acceso directo o ítem de navegación premium diseñado para la página de bienvenida o tableros de control. Soporta iconos dinámicos, títulos, descripciones, y 6 variantes de colores de acento.',
  category: 'Presentación',
  props: [
    { name: 'label', type: 'string', default: 'undefined', description: 'Título o etiqueta de la tarjeta.' },
    { name: 'to', type: 'string', default: 'undefined', description: 'Ruta de destino para la navegación.' },
    { name: 'icon', type: 'Component', default: 'undefined', description: 'Componente de icono de Lucide a mostrar.' },
    { name: 'description', type: 'string', default: 'undefined', description: 'Texto descriptivo secundario.' },
    { name: 'color', type: '"success" | "primary" | "warning" | "info" | "error" | "default"', default: '"default"', description: 'Color de acento del contenedor del icono y del texto en estado hover.' }
  ],
  demoOptions: [
    { key: 'label', label: 'Label', type: 'text', value: 'Proyectos' },
    { key: 'to', label: 'Route Link', type: 'text', value: '/projects' },
    { key: 'description', label: 'Description', type: 'text', value: 'Gestione sus proyectos de desarrollo y construcción.' },
    { key: 'color', label: 'Color Theme', type: 'select', options: ['default', 'primary', 'success', 'warning', 'info', 'error'], value: 'primary' }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    label="${opts.label || 'Proyectos'}"`)
    attrs.push(`    to="${opts.to || '/projects'}"`)
    if (opts.description) attrs.push(`    description="${opts.description}"`)
    if (opts.color && opts.color !== 'default') attrs.push(`    color="${opts.color}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceWelcomeItem } from '@shared/alice-ui'
import { FolderGit2 } from 'lucide-vue-next'
</script>

<template>
  <AliceWelcomeItem
    :icon="FolderGit2"${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variaciones de Color (Color Themes)',
      wrapInCard: true,
      items: [
        {
          label: 'Default',
          props: { label: 'Configuración', to: '/settings', description: 'Ajustes globales.', color: 'default' }
        },
        {
          label: 'Primary',
          props: { label: 'Proyectos', to: '/projects', description: 'Gestor de proyectos.', color: 'primary' }
        },
        {
          label: 'Success',
          props: { label: 'Bandeja', to: '/inbox', description: 'Mensajes recibidos.', color: 'success' }
        },
        {
          label: 'Warning',
          props: { label: 'Alertas', to: '/alerts', description: 'Panel de avisos.', color: 'warning' }
        },
        {
          label: 'Info',
          props: { label: 'Ayuda', to: '/help', description: 'Centro de soporte.', color: 'info' }
        },
        {
          label: 'Error',
          props: { label: 'Reportes', to: '/reports', description: 'Registro de fallos.', color: 'error' }
        }
      ]
    }
  ]
}
