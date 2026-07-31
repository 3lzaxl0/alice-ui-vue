import type { ComponentDoc } from '../../types'

export const drawerMeta: ComponentDoc = {
  name: 'AliceDrawer',
  description: 'Panel deslizable lateral (Drawer) ideal para formularios secundarios, detalle de registros o navegación rápida.',
  category: 'Contenedores',
  props: [
    { name: 'show', type: 'boolean', default: 'false', description: 'Controla la visibilidad del drawer lateral.' },
    { name: 'title', type: 'string', default: "''", description: 'Título del encabezado del drawer.' },
    { name: 'confirmLabel', type: 'string', default: "'Guardar'", description: 'Texto del botón de confirmación.' },
    { name: 'cancelLabel', type: 'string', default: "'Cancelar'", description: 'Texto del botón de cancelación.' },
    { name: 'confirmVariant', type: 'primary | success | warning | error | info', default: "'primary'", description: 'Color semántico del botón de acción.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Muestra estado de carga en el botón de confirmación.' },
    { name: 'width', type: 'string', default: "'450px'", description: 'Ancho CSS del drawer (ej: "450px", "600px").' },
    { name: 'showCancel', type: 'boolean', default: 'true', description: 'Muestra u oculta el botón cancelar.' },
  ],
  demoOptions: [
    { key: 'show', label: 'Mostrar Drawer (show)', type: 'boolean', value: false },
    { key: 'title', label: 'Título', type: 'text', value: 'Detalle de Registro' },
    { key: 'confirmLabel', label: 'Texto Confirmar', type: 'text', value: 'Guardar' },
    { key: 'confirmVariant', label: 'Variante Confirmar', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info'], value: 'primary' },
    { key: 'loading', label: 'Estado Carga', type: 'boolean', value: false },
    { key: 'showCancel', label: 'Mostrar Botón Cancelar', type: 'boolean', value: true },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = [
      '    :show="showDrawer"',
      `    title="${opts.title || 'Detalle de Registro'}"`
    ]
    if (opts.confirmLabel && opts.confirmLabel !== 'Guardar') attrs.push(`    confirm-label="${opts.confirmLabel}"`)
    if (opts.confirmVariant && opts.confirmVariant !== 'primary') attrs.push(`    confirm-variant="${opts.confirmVariant}"`)
    if (opts.loading === true) attrs.push('    :loading="true"')
    if (opts.showCancel === false) attrs.push('    :show-cancel="false"')

    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceDrawer, AliceButton } from '@shared/alice-ui'

const showDrawer = ref(false)
</script>

<template>
  <AliceButton @click="showDrawer = true">Abrir Drawer</AliceButton>
  <AliceDrawer
${attrs.join('\n')}
    @confirm="showDrawer = false"
    @cancel="showDrawer = false"
  >
    Contenido del panel deslizable.
  </AliceDrawer>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes de Confirmación',
      wrapInCard: true,
      items: [
        { label: 'Primary', props: { show: false, title: 'Panel de Edición', confirmVariant: 'primary' } },
        { label: 'Success', props: { show: false, title: 'Confirmar Envío', confirmVariant: 'success', confirmLabel: 'Aprobar' } },
      ],
    },
  ],
}
