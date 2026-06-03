import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const unauthorizedMeta: ComponentDoc = {
  name: 'AliceUnauthorized',
  description: 'Un layout premium de estado de error (Unauthorized Error Card) para el control de accesos. Presenta un escudo de alerta animado, título, mensaje personalizado y botones de acción para volver al inicio o cerrar sesión.',
  category: 'Layout',
  props: [
    { name: 'title', type: 'string', default: '"Acceso No Autorizado"', description: 'Título principal de la advertencia.' },
    { name: 'message', type: 'string', default: 'Mensaje genérico de falta de roles.', description: 'Mensaje descriptivo secundario.' },
    { name: 'showHome', type: 'boolean', default: 'false', description: 'Muestra u oculta el botón para ir al inicio.' }
  ],
  demoOptions: [
    { key: 'title', label: 'Title text', type: 'text', value: 'Sin Permisos' },
    { key: 'message', label: 'Description message', type: 'text', value: 'Tu cuenta actual no cuenta con privilegios de administrador para ingresar a esta sección.' },
    { key: 'showHome', label: 'Show Home Button', type: 'boolean', value: true }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.title) attrs.push(`    title="${opts.title}"`)
    if (opts.message) attrs.push(`    message="${opts.message}"`)
    if (opts.showHome) attrs.push(`    :show-home="true"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { AliceUnauthorized } from '@shared/alice-ui'

const handleLogout = () => {
  console.log('Cerrar sesión...')
}

const handleGoHome = () => {
  console.log('Ir al inicio...')
}
</script>

<template>
  <AliceUnauthorized${attrsStr}    @logout="handleLogout"
    @go-home="handleGoHome"
  />
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados de la Vista de No Autorizado',
      wrapInCard: false,
      items: [
        {
          label: 'Error Estándar con Botón de Inicio',
          props: {
            title: 'Acceso Restringido',
            message: 'No tienes los permisos requeridos para auditar esta sección de seguridad. Si consideras esto un error contacta a soporte técnico.',
            showHome: true
          }
        }
      ]
    }
  ]
}
