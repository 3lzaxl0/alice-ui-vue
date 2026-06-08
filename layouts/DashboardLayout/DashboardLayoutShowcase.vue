<script setup lang="ts">
import { ref } from 'vue'
import {
  AliceDashboardLayout,
  AliceSidebarGroup,
  AliceSidebarItem,
  AliceFlex,
  AliceCard,
  AliceText,
  AliceBadge,
  AliceContainer
} from '@shared/alice-ui'
import {
  LayoutDashboard,
  Users,
  Settings,
  Shield,
  FileText
} from 'lucide-vue-next'

const roles = ref([
  { domainCode: 'ADMIN', roleName: 'Administrador' }
])
</script>

<template>
  <div class="flex flex-col gap-6 w-full">
    
    <!-- Sección de Introducción en Showcase -->
    <AliceCard radius="xl">
      <AliceFlex direction="col" gap="xs">
        <AliceText variant="title" weight="bold">Estructura Multipaneles Alice UI</AliceText>
        <AliceText variant="body" color="muted">
          AliceDashboardLayout automatiza la creación de vistas complejas de gestión empresarial. Integra la navegación
          izquierda, la barra superior fija (con título, descripción, botón de actualización) y el visor de contenido
          con soporte de transiciones fluidas.
        </AliceText>
      </AliceFlex>
    </AliceCard>

    <!-- Vista previa de Layout Real (Contenida) -->
    <AliceContainer padding="none" border-style="solid" class="h-[500px] relative rounded-2xl overflow-hidden shadow-sm">
      <AliceDashboardLayout
        sidebar-title="Alice Showcase"
        user-name="Demo Developer"
        :user-roles="roles"
        active-role-code="ADMIN"
        header-title="Analíticas"
        header-description="Monitorización de endpoints y consumo de APIs"
        :show-theme-toggle="true"
        :show-logout="false"
        :scrollable="true"
        class="absolute inset-0! h-full! w-full!"
      >
        <template #sidebar>
          <AliceSidebarGroup title="Navegación" />
          <AliceSidebarItem label="Estadísticas" :icon="LayoutDashboard" active />
          <AliceSidebarItem label="Usuarios" :icon="Users" />
          <AliceSidebarItem label="Logs de API" :icon="FileText" />
          
          <AliceSidebarGroup title="Administración" />
          <AliceSidebarItem label="Políticas" :icon="Shield" />
          <AliceSidebarItem label="Ajustes" :icon="Settings" />
        </template>

        <!-- Mock de Dashboard en Showcase -->
        <AliceFlex direction="col" gap="md" class="w-full">
          <AliceFlex gap="md" :wrap="true" class="w-full">
            <AliceCard class="flex-1" radius="lg">
              <AliceFlex direction="col" gap="xs">
                <AliceText variant="caption" color="muted">PETICIONES (24H)</AliceText>
                <AliceText variant="h3" weight="bold">1.2M</AliceText>
                <AliceBadge label="Saludable" variant="success" type="soft" />
              </AliceFlex>
            </AliceCard>

            <AliceCard class="flex-1" radius="lg">
              <AliceFlex direction="col" gap="xs">
                <AliceText variant="caption" color="muted">TIEMPO DE RESPUESTA</AliceText>
                <AliceText variant="h3" weight="bold">142 ms</AliceText>
                <AliceBadge label="Excelente" variant="success" type="soft" />
              </AliceFlex>
            </AliceCard>
          </AliceFlex>

          <AliceCard radius="lg" title="Estado de los Microservicios">
            <AliceFlex direction="col" gap="sm">
              <AliceFlex justify="between" align="center" class="border-b border-gray-50 dark:border-white/5 pb-2">
                <AliceText variant="body" weight="medium">Servicio de Autenticación</AliceText>
                <AliceBadge label="Operativo" variant="success" type="soft" />
              </AliceFlex>
              <AliceFlex justify="between" align="center" class="border-b border-gray-50 dark:border-white/5 pb-2">
                <AliceText variant="body" weight="medium">Servicio de Facturación</AliceText>
                <AliceBadge label="Operativo" variant="success" type="soft" />
              </AliceFlex>
              <AliceFlex justify="between" align="center">
                <AliceText variant="body" weight="medium">Servicio de Notificaciones</AliceText>
                <AliceBadge label="Mantenimiento" variant="warning" type="soft" />
              </AliceFlex>
            </AliceFlex>
          </AliceCard>
        </AliceFlex>
      </AliceDashboardLayout>
    </AliceContainer>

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
/* Posicionar el sidebar de forma absoluta dentro de la caja contenedora del showcase */
:deep(aside) {
  position: absolute !important;
  height: 100% !important;
  z-index: 10;
}
</style>
