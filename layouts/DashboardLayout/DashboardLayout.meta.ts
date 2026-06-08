import type { ComponentDoc } from '../../types'

export const dashboardLayoutMeta: ComponentDoc = {
  name: 'AliceDashboardLayout',
  description: 'Layout estructural completo para dashboards, que integra de forma automatizada barra lateral (Sidebar), cabecera de página (PageHeader), cuerpo con scroll independiente y sistema global de notificaciones (Toast).',
  category: 'Layout',
  props: [
    { name: 'sidebarTitle', type: 'string', default: '""', description: 'Título principal de la barra lateral.' },
    { name: 'userName', type: 'string', default: '""', description: 'Nombre de usuario a mostrar en el panel lateral.' },
    { name: 'userRoles', type: 'UserRole[]', default: '[]', description: 'Lista de roles accesibles por el usuario en el sidebar.' },
    { name: 'activeRoleCode', type: 'string | null', default: 'null', description: 'Código del rol actualmente activo.' },
    { name: 'headerTitle', type: 'string', default: '""', description: 'Título que se muestra en la cabecera.' },
    { name: 'headerDescription', type: 'string', default: '""', description: 'Descripción o subtítulo en la cabecera.' },
    { name: 'headerIcon', type: 'Component', default: 'undefined', description: 'Componente de ícono (lucide) a renderizar en la cabecera.' },
    { name: 'persistence', type: 'boolean', default: 'true', description: 'Activa KeepAlive sobre las vistas del enrutador.' },
    { name: 'showToast', type: 'boolean', default: 'true', description: 'Muestra/oculta el sistema de notificaciones Toast global en el layout.' },
    { name: 'showThemeToggle', type: 'boolean', default: 'true', description: 'Muestra/oculta el interruptor de modo oscuro.' },
    { name: 'showLogout', type: 'boolean', default: 'true', description: 'Muestra/oculta el botón de cerrar sesión.' },
    { name: 'showColorPicker', type: 'boolean', default: 'false', description: 'Muestra/oculta el selector de colores de tema en el sidebar.' },
    { name: 'scrollable', type: 'boolean', default: 'false', description: 'Controla si el área de contenido principal tiene scroll vertical independiente.' },
    { name: 'headerRefreshable', type: 'boolean', default: 'false', description: 'Muestra un botón de actualización en la cabecera del panel.' },
    { name: 'headerRefreshing', type: 'boolean', default: 'false', description: 'Controla el estado animado de carga del botón de actualización.' },
  ],
  demoOptions: [
    { key: 'sidebarTitle', label: 'Sidebar Title', type: 'text', value: 'Alice Admin' },
    { key: 'userName', label: 'User Name', type: 'text', value: 'Administrador' },
    { key: 'headerTitle', label: 'Header Title', type: 'text', value: 'Panel Principal' },
    { key: 'headerDescription', label: 'Header Description', type: 'text', value: 'Resumen e indicadores clave de rendimiento.' },
    { key: 'showThemeToggle', label: 'Dark Mode Toggle', type: 'boolean', value: true },
    { key: 'showColorPicker', label: 'Color Picker', type: 'boolean', value: false },
    { key: 'scrollable', label: 'Content Scrollable', type: 'boolean', value: true },
    { key: 'headerRefreshable', label: 'Header Refreshable', type: 'boolean', value: true },
    { key: 'headerRefreshing', label: 'Header Refreshing', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    sidebar-title="${opts.sidebarTitle || 'Alice Admin'}"`)
    attrs.push(`    user-name="${opts.userName || 'Usuario'}"`)
    if (opts.showThemeToggle === false) attrs.push(`    :show-theme-toggle="false"`)
    if (opts.showColorPicker === true) attrs.push(`    :show-color-picker="true"`)
    if (opts.showLogout === false) attrs.push(`    :show-logout="false"`)
    if (opts.scrollable === true) attrs.push(`    :scrollable="true"`)
    if (opts.headerRefreshable === true) attrs.push(`    header-refreshable`)
    if (opts.headerRefreshing === true) attrs.push(`    :header-refreshing="true"`)
    if (opts.headerTitle) attrs.push(`    header-title="${opts.headerTitle}"`)
    if (opts.headerDescription) attrs.push(`    header-description="${opts.headerDescription}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '

    return `<script setup lang="ts">
import { ref } from 'vue'
import {
  AliceDashboardLayout,
  AliceSidebarGroup,
  AliceSidebarItem,
  AliceFlex,
  AliceCard,
  AliceText
} from '@shared/alice-ui'
import { LayoutDashboard, Users } from 'lucide-vue-next'

const activeMenu = ref('dashboard')
const roles = [
  { domainCode: 'ADMIN', roleName: 'Administrador' },
  { domainCode: 'USER', roleName: 'Operador' }
]
const activeRole = ref('ADMIN')

function handleLogout() {
  console.log('Sesión cerrada')
}

function handleSwitchRole(code: string) {
  activeRole.value = code
}
</script>

<template>
  <AliceDashboardLayout${attrsStr}  :user-roles="roles"
    v-model:active-role-code="activeRole"
    @logout="handleLogout"
    @switch-role="handleSwitchRole"
  >
    <!-- Slots del Menú Lateral -->
    <template #sidebar>
      <AliceSidebarGroup title="Navegación" />
      <AliceSidebarItem
        label="Dashboard"
        :icon="LayoutDashboard"
        :active="activeMenu === 'dashboard'"
        @click="activeMenu = 'dashboard'"
      />
      <AliceSidebarItem
        label="Usuarios"
        :icon="Users"
        :active="activeMenu === 'users'"
        @click="activeMenu = 'users'"
      />
    </template>

    <!-- Contenido Principal -->
    <AliceFlex direction="col" gap="md" class="w-full">
      <AliceCard radius="xl">
        <AliceText v-if="activeMenu === 'dashboard'" variant="body">
          Bienvenido al panel de control principal.
        </AliceText>
        <AliceText v-else variant="body">
          Contenido de la sección de usuarios.
        </AliceText>
      </AliceCard>
    </AliceFlex>
  </AliceDashboardLayout>
</template>`
  },
  showcaseSections: [
    {
      title: 'Configuraciones de Visualización',
      items: [
        { label: 'Estructura Estándar de Panel', props: { sidebarTitle: 'Alice ERP', userName: 'Super User', headerTitle: 'Panel General', headerDescription: 'Vista de control central' } }
      ]
    }
  ]
}
