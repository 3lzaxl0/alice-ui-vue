import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const popoverMeta: ComponentDoc = {
  name: 'AlicePopover',
  description:
    'Contenedor flotante interactivo (popover) avanzado que se posiciona de forma inteligente respecto a un disparador. Soporta teleport, flipping automático para evitar salirse de pantalla, vistas a pantalla completa en dispositivos móviles y control bidireccional mediante v-model.',
  category: 'Feedback',
  props: [
    {
      name: 'placement',
      type: "'bottom-left' | 'bottom-right' | 'bottom-center' | 'top-left' | 'top-right' | 'top-center'",
      default: "'bottom-right'",
      description: 'Posición preferida de despliegue del menú respecto al disparador.',
    },
    {
      name: 'closeOnClick',
      type: 'boolean',
      default: 'true',
      description: 'Cierra el popover automáticamente al hacer clic en cualquier opción dentro del menú.',
    },
    {
      name: 'modelValue',
      type: 'boolean',
      default: 'undefined',
      description: 'Permite controlar externamente el estado de apertura (abierto/cerrado) mediante v-model.',
    },
    {
      name: 'mobileFullscreen',
      type: 'boolean',
      default: 'false',
      description: 'En dispositivos móviles, transforma el popover en una hoja inferior (bottom sheet) a pantalla completa con fondo oscurecido.',
    },
    {
      name: 'teleport',
      type: 'boolean',
      default: 'true',
      description: 'Transporta el cuerpo del popover al final del documento (body) para evitar problemas de overflow y z-index en contenedores padres.',
    },
    {
      name: 'offset',
      type: 'number',
      default: '8',
      description: 'Separación en píxeles entre la burbuja del popover y el elemento disparador.',
    },
    {
      name: 'autoPlacement',
      type: 'boolean',
      default: 'true',
      description: 'Reposiciona la burbuja dinámicamente si no tiene suficiente espacio en la pantalla.',
    },
  ],
  demoOptions: [
    {
      key: 'placement',
      label: 'Posición Inicial',
      type: 'select',
      options: ['bottom-right', 'bottom-left', 'bottom-center', 'top-right', 'top-left', 'top-center'],
      value: 'bottom-right',
    },
    { key: 'closeOnClick', label: 'Cerrar al hacer click dentro', type: 'boolean', value: true },
    { key: 'mobileFullscreen', label: 'Modo Móvil (Fullscreen)', type: 'boolean', value: false },
    { key: 'offset', label: 'Desplazamiento (Offset)', type: 'text', value: '8' },
  ],
  codeTemplate: (opts) => {
    return `<script setup lang="ts">
import { AlicePopover, AliceButton, AliceText } from '@shared/alice-ui'
import { ChevronDown, Edit, Trash2 } from 'lucide-vue-next'
</script>

<template>
  <AlicePopover
    placement="${opts.placement || 'bottom-right'}"
    :close-on-click="${opts.closeOnClick ?? true}"
    :mobile-fullscreen="${opts.mobileFullscreen ?? false}"
    :offset="${Number(opts.offset || 8)}"
  >
    <template #trigger="{ open }">
      <AliceButton variant="primary" :icon="ChevronDown" icon-position="right">
        Opciones de Cuenta
      </AliceButton>
    </template>
    
    <div class="p-3 flex flex-col gap-2 w-48">
      <AliceText weight="semibold" variant="label">Acciones Rápidas</AliceText>
      <AliceButton variant="info" size="sm" design="outline" :icon="Edit">Editar</AliceButton>
      <AliceButton variant="danger" size="sm" design="outline" :icon="Trash2">Eliminar</AliceButton>
    </div>
  </AlicePopover>
</template>`
  },
  showcaseSections: [
    {
      title: 'Ejemplos de Uso',
      wrapInCard: false,
      items: [
        {
          label: 'Galería de Popovers',
          props: {},
        },
      ],
    },
  ],
}
