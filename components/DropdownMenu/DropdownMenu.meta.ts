import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const dropdownMenuMeta: ComponentDoc = {
  name: 'AliceDropdownMenu',
  description: 'Componente de menú desplegable de selección (Dropdown Menu) diseñado para listas de opciones flotantes rápidas, con soporte para estilos bordered y minimalistas (ghost), navegación de teclado WAI-ARIA y posicionamiento dinámico.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: 'string | number | null', default: 'null', description: 'Valor seleccionado del menú (v-model).' },
    { name: 'options', type: 'Option[]', default: '[]', description: 'Lista de opciones del menú, cada una con un label y value.' },
    { name: 'label', type: 'string', default: '""', description: 'Etiqueta descriptiva superior.' },
    { name: 'placeholder', type: 'string', default: '"Seleccionar..."', description: 'Texto sugerido cuando no hay opción seleccionada.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción con el menú.' },
    { name: 'design', type: 'default | ghost', default: '"default"', description: 'Diseño visual de la caja del disparador. default es de tipo input con bordes y ghost es minimalista tipo texto.' },
    { name: 'size', type: 'sm | md', default: '"md"', description: 'Tamaño físico de la caja del disparador.' },
    { name: 'placement', type: 'bottom-left | bottom-right | bottom-center | top-left | top-right | top-center', default: '"bottom-left"', description: 'Ubicación física del menú desplegable.' },
    { name: 'mobileFullscreen', type: 'boolean', default: 'false', description: 'Abre el menú a pantalla completa en dispositivos móviles.' },
  ],
  demoOptions: [
    { key: 'modelValue', label: 'modelValue (Valor)', type: 'text', value: 'opcion-1' },
    { key: 'label', label: 'Label', type: 'text', value: 'Menú de Acciones' },
    { key: 'design', label: 'Design', type: 'select', options: ['default', 'ghost'], value: 'default' },
    { key: 'size', label: 'Size', type: 'select', options: ['sm', 'md'], value: 'md' },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
    { key: 'placement', label: 'Placement', type: 'select', options: ['bottom-left', 'bottom-right', 'bottom-center', 'top-left', 'top-right', 'top-center'], value: 'bottom-left' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push('    v-model="selectedAction"')
    attrs.push('    :options="menuOptions"')
    if (opts.label) attrs.push(`    label="${opts.label}"`)
    if (opts.design !== 'default') attrs.push(`    design="${opts.design}"`)
    if (opts.size !== 'md') attrs.push(`    size="${opts.size}"`)
    if (opts.disabled === true) attrs.push('    :disabled="true"')
    if (opts.placement !== 'bottom-left') attrs.push(`    placement="${opts.placement}"`)
    
    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceDropdownMenu } from '@shared/alice-ui'

const selectedAction = ref(${opts.modelValue ? `'${opts.modelValue}'` : 'null'})
const menuOptions = ref([
  { label: 'Editar Perfil', value: 'opcion-1' },
  { label: 'Configuración', value: 'opcion-2' },
  { label: 'Cerrar Sesión', value: 'opcion-3' }
])
</script>

<template>
  <AliceDropdownMenu${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes Visuales (design)',
      wrapInCard: false,
      items: [
        { label: 'Default (Bordered)', props: { modelValue: 'opcion-1', design: 'default', label: 'Estilo Default', options: [{ label: 'Opción 1', value: 'opcion-1' }, { label: 'Opción 2', value: 'opcion-2' }] } },
        { label: 'Ghost (Minimal)', props: { modelValue: 'opcion-1', design: 'ghost', label: 'Estilo Ghost', options: [{ label: 'Opción 1', value: 'opcion-1' }, { label: 'Opción 2', value: 'opcion-2' }] } },
      ],
    },
    {
      title: 'Tamaños Físicos (size)',
      wrapInCard: false,
      items: [
        { label: 'Small (sm) Default', props: { modelValue: null, size: 'sm', design: 'default', placeholder: 'Compacto', options: [{ label: 'A', value: 'a' }] } },
        { label: 'Medium (md) Default', props: { modelValue: null, size: 'md', design: 'default', placeholder: 'Estándar', options: [{ label: 'A', value: 'a' }] } },
        { label: 'Small (sm) Ghost', props: { modelValue: 'a', size: 'sm', design: 'ghost', options: [{ label: 'Opción A', value: 'a' }] } },
      ],
    },
  ],
}
