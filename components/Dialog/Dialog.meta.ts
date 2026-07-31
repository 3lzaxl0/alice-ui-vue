import type { ComponentDoc } from '../../types'

export const dialogMeta: ComponentDoc = {
  name: 'AliceDialog',
  description: 'Ventana modal superpuesta (diálogo) configurable para confirmaciones, formularios o contenido detallado.',
  category: 'Contenedores',
  props: [
    { name: 'show', type: 'boolean', default: 'false', description: 'Controla la visibilidad del diálogo modal.' },
    { name: 'title', type: 'string', default: "''", description: 'Título principal del encabezado del diálogo.' },
    { name: 'description', type: 'string', default: "''", description: 'Subtítulo o descripción breve en el encabezado.' },
    { name: 'confirmLabel', type: 'string', default: "'Confirmar'", description: 'Texto del botón de confirmación.' },
    { name: 'cancelLabel', type: 'string', default: "'Cancelar'", description: 'Texto del botón de cancelación.' },
    { name: 'confirmVariant', type: 'primary | success | warning | error | info', default: "'primary'", description: 'Color semántico del botón de confirmación.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Estado de carga para acciones asíncronas.' },
    { name: 'maxWidth', type: 'string', default: "''", description: 'Ancho máximo personalizado CSS (ej: "600px").' },
    { name: 'size', type: 'default | fullscreen', default: "'default'", description: 'Modo de tamaño (pantalla completa o centrado).' },
    { name: 'padding', type: 'default | compact | none', default: "'default'", description: 'Espaciado interno del cuerpo del diálogo.' },
    { name: 'hideFooter', type: 'boolean', default: 'false', description: 'Oculta la barra inferior con los botones de acción.' },
    { name: 'preventClose', type: 'boolean', default: 'false', description: 'Previene cerrar el diálogo al hacer clic fuera o presionar Esc.' },
  ],
  demoOptions: [
    { key: 'show', label: 'Mostrar Diálogo (show)', type: 'boolean', value: false },
    { key: 'title', label: 'Título', type: 'text', value: 'Confirmar Acción' },
    { key: 'description', label: 'Descripción', type: 'text', value: '¿Estás seguro de que deseas realizar esta acción?' },
    { key: 'confirmLabel', label: 'Texto Confirmar', type: 'text', value: 'Aceptar' },
    { key: 'cancelLabel', label: 'Texto Cancelar', type: 'text', value: 'Cancelar' },
    { key: 'confirmVariant', label: 'Variante Confirmar', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info'], value: 'primary' },
    { key: 'size', label: 'Tamaño (size)', type: 'select', options: ['default', 'fullscreen'], value: 'default' },
    { key: 'padding', label: 'Padding', type: 'select', options: ['default', 'compact', 'none'], value: 'default' },
    { key: 'hideFooter', label: 'Ocultar Footer', type: 'boolean', value: false },
    { key: 'loading', label: 'Estado Carga', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = [
      '    :show="showDialog"',
      `    title="${opts.title || 'Confirmar Acción'}"`
    ]
    if (opts.description) attrs.push(`    description="${opts.description}"`)
    if (opts.confirmLabel && opts.confirmLabel !== 'Confirmar') attrs.push(`    confirm-label="${opts.confirmLabel}"`)
    if (opts.cancelLabel && opts.cancelLabel !== 'Cancelar') attrs.push(`    cancel-label="${opts.cancelLabel}"`)
    if (opts.confirmVariant && opts.confirmVariant !== 'primary') attrs.push(`    confirm-variant="${opts.confirmVariant}"`)
    if (opts.size !== 'default') attrs.push(`    size="${opts.size}"`)
    if (opts.padding !== 'default') attrs.push(`    padding="${opts.padding}"`)
    if (opts.hideFooter === true) attrs.push('    :hide-footer="true"')
    if (opts.loading === true) attrs.push('    :loading="true"')

    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceDialog, AliceButton } from '@shared/alice-ui'

const showDialog = ref(false)
</script>

<template>
  <AliceButton @click="showDialog = true">Abrir Diálogo</AliceButton>
  <AliceDialog
${attrs.join('\n')}
    @confirm="showDialog = false"
    @cancel="showDialog = false"
  >
    Contenido principal del diálogo.
  </AliceDialog>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes de Confirmación',
      wrapInCard: true,
      items: [
        { label: 'Primary', props: { show: false, title: 'Información', confirmVariant: 'primary' } },
        { label: 'Error / Eliminar', props: { show: false, title: 'Eliminar Registro', confirmVariant: 'error', confirmLabel: 'Eliminar' } },
      ],
    },
  ],
}
