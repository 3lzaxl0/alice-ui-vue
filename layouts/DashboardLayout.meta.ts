import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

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
    { key: 'showColorPicker', label: 'Color Picker', type: 'boolean', value: true },
    { key: 'scrollable', label: 'Content Scrollable', type: 'boolean', value: true },
    { key: 'headerRefreshable', label: 'Header Refreshable', type: 'boolean', value: true },
    { key: 'headerRefreshing', label: 'Header Refreshing', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    return `<AliceDashboardLayout
  sidebar-title="${opts.sidebarTitle || 'Alice Admin'}"
  user-name="${opts.userName || 'Usuario'}"
  header-title="${opts.headerTitle || 'Título'}"
  header-description="${opts.headerDescription || 'Subtítulo'}"
  :show-color-picker="${opts.showColorPicker ?? true}"
  :header-refreshable="${opts.headerRefreshable ?? true}"
  :header-refreshing="${opts.headerRefreshing ?? false}"
>
  <template #sidebar>
    <!-- Elementos del Sidebar -->
  </template>
  <!-- Contenido principal -->
</AliceDashboardLayout>`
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
