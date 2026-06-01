import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const datePickerMeta: ComponentDoc = {
  name: 'AliceDatePicker',
  description: 'Componente de selección de fecha (Date Picker) que permite ingresar y seleccionar fechas de manera intuitiva, con soporte para escritura en máscara, validaciones y ventana emergente de calendario.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: 'string | null', default: 'null', description: 'Fecha seleccionada en formato estándar ISO YYYY-MM-DD (v-model).' },
    { name: 'label', type: 'string', default: '""', description: 'Etiqueta descriptiva superior.' },
    { name: 'placeholder', type: 'string', default: '""', description: 'Texto sugerido cuando no hay fecha seleccionada.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción con el selector.' },
    { name: 'error', type: 'boolean | string', default: 'false', description: 'Estado de error visual o mensaje de error descriptivo.' },
    { name: 'errorMessage', type: 'string', default: '""', description: 'Mensaje descriptivo que se muestra debajo si hay un error.' },
    { name: 'helperText', type: 'string', default: '""', description: 'Texto de ayuda inferior secundario.' },
    { name: 'displayFormat', type: 'string', default: '"DD/MM/YYYY"', description: 'Formato visual de renderizado y de escritura por máscara.' },
    { name: 'placement', type: 'bottom-left | bottom-right | bottom-center | top-left | top-right | top-center', default: '"bottom-left"', description: 'Ubicación física del popover del calendario.' },
    { name: 'mobileFullscreen', type: 'boolean', default: 'true', description: 'Abre el calendario a pantalla completa en dispositivos móviles.' },
    { name: 'maxDate', type: 'string | null', default: 'null', description: 'Fecha máxima permitida en formato ISO YYYY-MM-DD.' },
  ],
  demoOptions: [
    { key: 'modelValue', label: 'modelValue (Fecha)', type: 'text', value: '2026-06-01' },
    { key: 'label', label: 'Label', type: 'text', value: 'Fecha de Nacimiento' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', value: 'Selecciona una fecha' },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
    { key: 'error', label: 'Error', type: 'boolean', value: false },
    { key: 'helperText', label: 'Helper Text', type: 'text', value: 'Ingresa tu fecha en formato DD/MM/YYYY' },
    { key: 'placement', label: 'Placement', type: 'select', options: ['bottom-left', 'bottom-right', 'bottom-center', 'top-left', 'top-right', 'top-center'], value: 'bottom-left' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push('    v-model="selectedDate"')
    if (opts.label) attrs.push(`    label="${opts.label}"`)
    if (opts.placeholder) attrs.push(`    placeholder="${opts.placeholder}"`)
    if (opts.disabled === true) attrs.push('    :disabled="true"')
    if (opts.error === true) attrs.push('    :error="true"')
    if (opts.helperText) attrs.push(`    helper-text="${opts.helperText}"`)
    if (opts.placement !== 'bottom-left') attrs.push(`    placement="${opts.placement}"`)
    
    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceDatePicker } from '@shared/alice-ui'

const selectedDate = ref(${opts.modelValue ? `'${opts.modelValue}'` : 'null'})
</script>

<template>
  <AliceDatePicker${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados Básicos',
      wrapInCard: false,
      items: [
        { label: 'Valor Inicial', props: { modelValue: '2026-06-01', label: 'Fecha con Valor' } },
        { label: 'Vacío con Placeholder', props: { modelValue: null, label: 'Fecha Vacía', placeholder: 'Selecciona una fecha' } },
        { label: 'Con Texto de Ayuda', props: { modelValue: null, label: 'Fecha con Guía', helperText: 'Fecha límite de facturación' } },
      ],
    },
    {
      title: 'Estados de Control',
      wrapInCard: false,
      items: [
        { label: 'Estado Deshabilitado', props: { modelValue: '2026-06-01', label: 'Deshabilitado', disabled: true } },
        { label: 'Estado de Error', props: { modelValue: null, label: 'Error de Validación', error: 'La fecha seleccionada no es válida.' } },
      ],
    },
  ],
}
