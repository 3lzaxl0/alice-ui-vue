<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import {
  AliceDashboardLayout,
  AliceSidebarGroup,
  AliceSidebarItem,
  AliceFlex,
  AliceCard,
  AliceText,
  AliceBadge,
  AliceEmpty,
  addAliceToast
} from '@shared/alice-ui'
import {
  LayoutDashboard,
  Users,
  Settings,
  Shield,
  FileText
} from 'lucide-vue-next'

const props = defineProps<{ demoState: Record<string, any> }>()

const activeMenu = ref('dashboard')
const roles = ref([
  { domainCode: 'ADMIN', roleName: 'Administrador' },
  { domainCode: 'USER', roleName: 'Operador' }
])
const activeRole = ref('ADMIN')

function handleLogout() {
  addAliceToast({
    title: 'Sesión Finalizada',
    message: 'Has cerrado sesión del sandbox correctamente.',
    type: 'info'
  })
}

function handleSwitchRole(code: string) {
  activeRole.value = code
  addAliceToast({
    title: 'Rol Cambiado',
    message: `Rol activo cambiado a: ${code}`,
    type: 'success'
  })
}

function handleRefresh() {
  addAliceToast({
    title: 'Datos Actualizados',
    message: 'El contenido del panel ha sido sincronizado.',
    type: 'success'
  })
}
</script>

<template>
  <!-- Contenedor con altura y escala contenida para previsualizar en el Lienzo del Sandbox -->
  <div class="w-full h-[600px] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden relative">
    <AliceDashboardLayout
      :sidebar-title="props.demoState.sidebarTitle || 'Alice Admin'"
      :user-name="props.demoState.userName || 'Usuario'"
      :user-roles="roles"
      :active-role-code="activeRole"
      :header-title="props.demoState.headerTitle || 'Panel Principal'"
      :header-description="props.demoState.headerDescription || 'Vista rápida del sistema'"
      :show-theme-toggle="props.demoState.showThemeToggle ?? true"
      :show-logout="props.demoState.showLogout ?? true"
      :show-color-picker="props.demoState.showColorPicker ?? false"
      :scrollable="props.demoState.scrollable ?? true"
      header-refreshable
      @logout="handleLogout"
      @switch-role="handleSwitchRole"
      @header-refresh="handleRefresh"
      class="absolute inset-0! h-full! w-full!"
    >
      <!-- Slots del Menú Lateral -->
      <template #sidebar>
        <AliceSidebarGroup title="Módulos" />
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
        <AliceSidebarItem
          label="Documentos"
          :icon="FileText"
          :active="activeMenu === 'docs'"
          @click="activeMenu = 'docs'"
        />

        <AliceSidebarGroup title="Ajustes" />
        <AliceSidebarItem
          label="Seguridad"
          :icon="Shield"
          :active="activeMenu === 'security'"
          @click="activeMenu = 'security'"
        />
        <AliceSidebarItem
          label="Configuración"
          :icon="Settings"
          :active="activeMenu === 'settings'"
          @click="activeMenu = 'settings'"
        />
      </template>

      <!-- Contenido Principal Dinámico en base al Tab Activo -->
      <AliceFlex direction="col" gap="md" class="w-full">

        <!-- Indicadores de estado mockeados -->
        <AliceFlex gap="md" :wrap="true" class="w-full">
          <AliceCard class="flex-1 min-w-[200px]" radius="lg">
            <AliceFlex direction="col" gap="xs">
              <AliceText variant="caption" color="muted" weight="medium">VENTAS TOTALES</AliceText>
              <AliceText variant="h3" color="primary" weight="bold">$12,450.00</AliceText>
              <AliceBadge label="+12.5% vs ayer" variant="success" type="soft" />
            </AliceFlex>
          </AliceCard>

          <AliceCard class="flex-1 min-w-[200px]" radius="lg">
            <AliceFlex direction="col" gap="xs">
              <AliceText variant="caption" color="muted" weight="medium">SESIONES ACTIVAS</AliceText>
              <AliceText variant="h3" color="primary" weight="bold">342</AliceText>
              <AliceBadge label="Estable" variant="info" type="soft" />
            </AliceFlex>
          </AliceCard>

          <AliceCard class="flex-1 min-w-[200px]" radius="lg">
            <AliceFlex direction="col" gap="xs">
              <AliceText variant="caption" color="muted" weight="medium">ALERTAS CRÍTICAS</AliceText>
              <AliceText variant="h3" color="primary" weight="bold">0</AliceText>
              <AliceBadge label="Sin riesgos" variant="success" type="soft" />
            </AliceFlex>
          </AliceCard>
        </AliceFlex>

        <!-- Detalle del menú seleccionado -->
        <AliceCard radius="xl" class="w-full">
          <AliceEmpty
            v-if="activeMenu !== 'dashboard'"
            :title="`Sección de ${activeMenu.toUpperCase()}`"
            description="Aquí se mostrarían las tablas y listados dinámicos de esta vista."
          />
          <AliceFlex v-else direction="col" gap="sm">
            <AliceText variant="title" weight="bold">Bienvenido al Panel de Control</AliceText>
            <AliceText variant="body" color="muted">
              Esta sección renderiza el contenido del slot principal. Usa el menú lateral para cambiar de secciones,
              cambiar el tema oscuro/claro o cambiar el rol de acceso.
            </AliceText>
          </AliceFlex>
        </AliceCard>

      </AliceFlex>
    </AliceDashboardLayout>
  </div>
</template>

<style scoped>
/* Evitar que el layout a pantalla completa tome todo el portal body, forzando posicionamiento contenido */
:deep(.min-h-screen) {
  min-height: 100% !important;
  height: 100% !important;
}
:deep(main) {
  height: 100% !important;
}
/* Posicionar el sidebar de forma absoluta dentro de la caja contenedora del sandbox */
:deep(aside) {
  position: absolute !important;
  height: 100% !important;
  z-index: 10;
}
</style>
