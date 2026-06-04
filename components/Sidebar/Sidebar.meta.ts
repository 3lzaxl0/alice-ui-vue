import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const sidebarMeta: ComponentDoc = {
  name: 'AliceSidebar',
  description: 'Barra lateral de navegación principal (Sidebar) premium y responsiva. Soporta contracción automática a mini-sidebar con menús flotantes interactivos al hacer hover, perfiles de usuario, conmutadores de roles integrados, selección de color de marca y cambio de tema oscuro.',
  category: 'Navegación',
  props: [
    { name: 'title', type: 'string', default: "''", description: 'Título principal de la barra (ej: nombre de la aplicación).' },
    { name: 'userName', type: 'string', default: "''", description: 'Nombre completo del usuario logueado.' },
    { name: 'activeRoleCode', type: 'string | null', default: 'null', description: 'Código del rol actualmente activo del usuario (v-model).' },
    { name: 'userRoles', type: 'UserRole[]', default: '[]', description: 'Lista de roles disponibles para el selector del usuario.' },
    { name: 'showThemeToggle', type: 'boolean', default: 'true', description: 'Muestra u oculta el botón de cambio de tema claro/oscuro.' },
    { name: 'showLogout', type: 'boolean', default: 'true', description: 'Muestra un botón de cerrar sesión al pie del menú.' },
    { name: 'showColorPicker', type: 'boolean', default: 'false', description: 'Habilita un selector interactivo para cambiar el color de marca (primary) dinámicamente.' },
    { name: 'persistence', type: 'boolean', default: 'false', description: 'Persiste el estado colapsado o expandido del sidebar en localStorage.' }
  ],
  demoOptions: [
    { key: 'title', label: 'Título App', type: 'text', value: 'Alice Portal' },
    { key: 'userName', label: 'Usuario', type: 'text', value: 'Alberto Alexander' },
    { key: 'showThemeToggle', label: 'Conmutador Tema', type: 'boolean', value: true },
    { key: 'showColorPicker', label: 'Selector Color', type: 'boolean', value: true },
    { key: 'showLogout', label: 'Botón Salir', type: 'boolean', value: true },
    { key: 'persistence', label: 'Persistir Estado', type: 'boolean', value: false }
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.title) attrs.push(`    title="${opts.title}"`)
    if (opts.userName) attrs.push(`    user-name="${opts.userName}"`)
    if (opts.showThemeToggle === false) attrs.push(`    :show-theme-toggle="false"`)
    if (opts.showColorPicker === true) attrs.push(`    :show-color-picker="true"`)
    if (opts.showLogout === false) attrs.push(`    :show-logout="false"`)
    if (opts.persistence === true) attrs.push(`    :persistence="true"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '

    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceSidebar, AliceSidebarGroup, AliceSidebarItem } from '@shared/alice-ui'
import { LayoutDashboard, Users, FileText, Settings } from 'lucide-vue-next'

const currentRoute = ref('/dashboard')
const activeRole = ref('admin')

const roles = [
  { domainCode: 'admin', roleName: 'Administrador' },
  { domainCode: 'editor', roleName: 'Editor' }
]

function onLogout() {
  console.log('Cerrar sesión activado')
}

function onSwitchRole(role: string) {
  activeRole.value = role
}
</script>

<template>
  <AliceSidebar${attrsStr}    v-model:active-role-code="activeRole"
    :user-roles="roles"
    @logout="onLogout"
    @switch-role="onSwitchRole"
  >
    <!-- Grupo 1 -->
    <AliceSidebarGroup title="Navegación" />
    <AliceSidebarItem
      label="Dashboard"
      :icon="LayoutDashboard"
      :active="currentRoute === '/dashboard'"
      @click="currentRoute = '/dashboard'"
    />
    <AliceSidebarItem
      label="Usuarios"
      :icon="Users"
      :active="currentRoute === '/users'"
      @click="currentRoute = '/users'"
    />

    <!-- Grupo 2 -->
    <AliceSidebarGroup title="Reportes" />
    <AliceSidebarItem
      label="Documentos"
      :icon="FileText"
      :active="currentRoute === '/docs'"
      @click="currentRoute = '/docs'"
    />

    <!-- Footer opcional -->
    <template #footer>
      <AliceSidebarItem
        label="Ajustes"
        :icon="Settings"
        :active="currentRoute === '/settings'"
        @click="currentRoute = '/settings'"
      />
    </template>
  </AliceSidebar>
</template>`
  },
  showcaseSections: [
    {
      title: 'Ejemplo de Barra Lateral',
      wrapInCard: false,
      items: [
        {
          label: 'Estructura Completa con Items y Grupos',
          props: {
            title: 'Alice Admin',
            userName: 'Alberto Alexander',
            showColorPicker: true,
            showThemeToggle: true,
            showLogout: true
          }
        }
      ]
    }
  ]
}
