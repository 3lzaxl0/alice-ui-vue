<script setup lang="ts">
import { ref } from 'vue'
import { AliceSidebar, AliceSidebarGroup, AliceSidebarItem, addAliceToast } from '@shared/alice-ui'
import { LayoutDashboard, Users, FileText, Settings } from 'lucide-vue-next'

interface ShowcaseItem {
  label: string
  props: Record<string, unknown>
}

interface ShowcaseSection {
  title: string
  wrapInCard?: boolean
  items: ShowcaseItem[]
}

defineProps<{
  componentName: string
  stateProps: Record<string, unknown>
  label?: string
  sections?: ShowcaseSection[]
}>()

const currentRoute = ref('/dashboard')
const activeRole = ref('admin')

const roles = [
  { domainCode: 'admin', roleName: 'Administrador' },
  { domainCode: 'editor', roleName: 'Editor' }
]

function onLogout() {
  addAliceToast({
    title: 'Sesión finalizada',
    message: 'Has cerrado sesión correctamente.',
    type: 'info'
  })
}

function onSwitchRole(role: string) {
  activeRole.value = role
  addAliceToast({
    title: 'Rol cambiado',
    message: `Ahora estás operando como ${role}.`,
    type: 'success'
  })
}
</script>

<template>
  <div class="w-full border border-gray-200 dark:border-white/10 relative overflow-hidden h-[650px]">
    <AliceSidebar
      :title="typeof stateProps.title === 'string' ? stateProps.title : 'Alice Portal'"
      :user-name="typeof stateProps.userName === 'string' ? stateProps.userName : 'Usuario Demo'"
      :show-theme-toggle="stateProps.showThemeToggle !== false"
      :show-color-picker="stateProps.showColorPicker === true"
      :show-logout="stateProps.showLogout !== false"
      :persistence="stateProps.persistence === true"
      v-model:active-role-code="activeRole"
      :user-roles="roles"
      @logout="onLogout"
      @switch-role="onSwitchRole"
      class="absolute! inset-y-0! left-0! h-full!"
    >
      <AliceSidebarGroup title="Módulos" />
      <AliceSidebarItem
        label="Inicio"
        :icon="LayoutDashboard"
        :active="currentRoute === '/dashboard'"
        is-button
        @click="currentRoute = '/dashboard'"
      />
      <AliceSidebarItem
        label="Usuarios"
        :icon="Users"
        :active="currentRoute === '/users'"
        is-button
        @click="currentRoute = '/users'"
      />

      <AliceSidebarGroup title="Reportes" />
      <AliceSidebarItem
        label="Documentos"
        :icon="FileText"
        :active="currentRoute === '/docs'"
        is-button
        @click="currentRoute = '/docs'"
      />

      <template #footer>
        <AliceSidebarItem
          label="Configuración"
          :icon="Settings"
          :active="currentRoute === '/settings'"
          is-button
          @click="currentRoute = '/settings'"
        />
      </template>
    </AliceSidebar>
  </div>
</template>

<style scoped>
:deep(aside) {
  position: absolute !important;
  height: 100% !important;
}
:deep(.transition-\[width\]) {
  position: absolute !important;
  height: 100% !important;
}
</style>
