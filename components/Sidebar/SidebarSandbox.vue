<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import { AliceContainer, AliceSidebar, AliceSidebarGroup, AliceSidebarItem, addAliceToast } from '@shared/alice-ui'
import { LayoutDashboard, Users, FileText, Settings } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()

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
  <!-- Limit width and overflow to preview cleanly in Doc sandbox -->
  <AliceContainer padding="sm" border-style="dashed" class="h-[650px]">
    <AliceSidebar
      :title="demoState.title || 'Alice App'"
      :user-name="demoState.userName || 'Usuario Demo'"
      :show-theme-toggle="demoState.showThemeToggle ?? true"
      :show-color-picker="demoState.showColorPicker ?? false"
      :show-logout="demoState.showLogout ?? true"
      :persistence="demoState.persistence ?? false"
      v-model:active-role-code="activeRole"
      :user-roles="roles"
      @logout="onLogout"
      @switch-role="onSwitchRole"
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
  </AliceContainer>
</template>

<style scoped>
/* Force absolute positioning so it doesn't take over the entire portal viewport layout */
:deep(aside) {
  position: absolute !important;
  height: 100% !important;
}
/* Hide the desktop spacer so it doesn't create a blank gap in the sandbox preview */
:deep(.transition-\[width\]) {
  display: none !important;
}
</style>
