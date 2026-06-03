import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const welcomeMeta: ComponentDoc = {
  name: 'AliceWelcome',
  description: 'Un layout premium de bienvenida (Dashboard Welcome Hero) para la página de inicio. Cuenta con una sección hero con fondo degradado y una rejilla responsiva de tarjetas de accesos directos configurables por color.',
  category: 'Layout',
  props: [
    { name: 'userName', type: 'string', default: 'undefined', description: 'Nombre del usuario a mostrar en el mensaje de bienvenida.' },
    { name: 'items', type: 'WelcomeItem[]', default: '[]', description: 'Arreglo de accesos directos de tipo { label, to, icon, description?, color? }.' }
  ],
  demoOptions: [
    { key: 'userName', label: 'User Name', type: 'text', value: 'Alexander' }
  ],
  codeTemplate: (opts) => {
    return `<script setup lang="ts">
import { AliceWelcome } from '@shared/alice-ui'
import { LayoutDashboard, BookOpen, Settings } from 'lucide-vue-next'

const welcomeItems = [
  {
    label: 'Dashboard',
    to: '/dashboard',
    icon: LayoutDashboard,
    description: 'Vista general y estadísticas del sistema.',
    color: 'primary'
  },
  {
    label: 'Documentación',
    to: '/docs',
    icon: BookOpen,
    description: 'Catálogo de componentes UI y guías.',
    color: 'success'
  },
  {
    label: 'Configuración',
    to: '/settings',
    icon: Settings,
    description: 'Ajustes del perfil y preferencias.',
    color: 'warning'
  }
]
</script>

<template>
  <AliceWelcome
    user-name="${opts.userName || 'Usuario'}"
    :items="welcomeItems"
  />
</template>`
  },
  showcaseSections: [
    {
      title: 'Diseño Completo (Full Layout)',
      wrapInCard: false,
      items: [
        {
          label: 'Vista Previa del Portal de Inicio',
          props: {
            userName: 'Desarrollador'
          }
        }
      ]
    }
  ]
}
