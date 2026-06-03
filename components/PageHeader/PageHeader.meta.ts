import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const pageHeaderMeta: ComponentDoc = {
  name: 'AlicePageHeader',
  description:
    'Cabecera de página premium con título, descripción opcional, ícono decorativo y botón de actualización integrado. Incluye un slot #actions para añadir botones y controles personalizados al lado derecho.',
  category: 'Layout',
  props: [
    {
      name: 'title',
      type: 'string',
      default: 'undefined',
      description: 'Título principal de la página. Requerido.',
    },
    {
      name: 'description',
      type: 'string',
      default: 'undefined',
      description: 'Subtítulo o descripción corta que se muestra debajo del título.',
    },
    {
      name: 'icon',
      type: 'Component',
      default: 'undefined',
      description: 'Componente de ícono (lucide-vue-next) que se muestra antes del título en color primario.',
    },
    {
      name: 'showRefresh',
      type: 'boolean',
      default: 'false',
      description: 'Muestra un botón de "Actualizar" en el extremo derecho de la cabecera.',
    },
    {
      name: 'refreshing',
      type: 'boolean',
      default: 'false',
      description: 'Activa el estado de carga en el botón de actualizar (ícono giratorio).',
    },
  ],
  demoOptions: [
    { key: 'title', label: 'Título', type: 'text', value: 'Gestión de Usuarios' },
    { key: 'description', label: 'Descripción', type: 'text', value: 'Administra los usuarios del sistema.' },
    { key: 'showRefresh', label: 'Botón Actualizar', type: 'boolean', value: true },
    { key: 'refreshing', label: 'Cargando (refreshing)', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    if (opts.title) attrs.push(`  title="${opts.title}"`)
    if (opts.description) attrs.push(`  description="${opts.description}"`)
    if (opts.showRefresh) attrs.push(`  :show-refresh="true"`)
    if (opts.refreshing) attrs.push(`  :refreshing="true"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { ref } from 'vue'
import { AlicePageHeader, AliceButton } from '@shared/alice-ui'
import { Users } from 'lucide-vue-next'

const isRefreshing = ref(false)

function handleRefresh() {
  isRefreshing.value = true
  setTimeout(() => (isRefreshing.value = false), 1500)
}
</script>

<template>
  <AlicePageHeader${attrsStr}  :icon="Users"
    :refreshing="isRefreshing"
    @refresh="handleRefresh"
  >
    <template #actions>
      <AliceButton variant="primary" size="sm">Nuevo</AliceButton>
    </template>
  </AlicePageHeader>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes de AlicePageHeader',
      wrapInCard: false,
      items: [
        {
          label: 'Sólo título',
          props: { title: 'Reportes Generales' },
        },
        {
          label: 'Con ícono y descripción',
          props: {
            title: 'Gestión de Usuarios',
            description: 'Administra los usuarios y permisos del sistema.',
          },
        },
        {
          label: 'Con botón de actualizar',
          props: {
            title: 'Dashboard',
            description: 'Vista general de métricas en tiempo real.',
            showRefresh: true,
          },
        },
        {
          label: 'Botón en estado de carga',
          props: {
            title: 'Cargando datos...',
            description: 'Sincronizando información con el servidor.',
            showRefresh: true,
            refreshing: true,
          },
        },
      ],
    },
  ],
}
