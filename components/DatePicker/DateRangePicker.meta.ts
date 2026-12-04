import type { ComponentDoc } from '../../types'

export const dateRangePickerMeta: ComponentDoc = {
  name: 'AliceDateRangePicker',
  description: 'Componente de selección de rango de fechas (Date Range Picker) que permite seleccionar un rango de inicio y fin dentro de un calendario interactivo fluido.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: '[string, string] | null', default: 'null', description: 'Rango de fechas seleccionado en formato estándar ISO [fechaInicio, fechaFin] (v-model).' },
    { name: 'label', type: 'string', default: '""', description: 'Etiqueta descriptiva superior.' },
    { name: 'placeholder', type: 'string', default: '"DD/MM/YYYY - DD/MM/YYYY"', description: 'Texto sugerido cuando no hay rango seleccionado.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción con el selector.' },
    { name: 'error', type: 'boolean', default: 'false', description: 'Estado de error visual de validación.' },
    { name: 'displayFormat', type: 'string', default: '"DD/MM/YYYY"', description: 'Formato visual de renderizado de las fechas.' },
    { name: 'required', type: 'boolean', default: 'false', description: 'Marca el campo como requerido en validaciones de formulario.' },
    { name: 'maxDate', type: 'string | null', default: 'undefined', description: 'Fecha máxima seleccionable en formato YYYY-MM-DD o la palabra clave "today".' },
    { name: 'minDate', type: 'string | null', default: 'undefined', description: 'Fecha mínima seleccionable en formato YYYY-MM-DD o la palabra clave "today".' },
  ],
  demoOptions: [
    { key: 'label', label: 'Label', type: 'text', value: 'Rango de Estadía' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', value: 'Selecciona tus fechas' },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
    { key: 'error', label: 'Error', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push('    v-model="selectedRange"')
    if (opts.label) attrs.push(`    label="${opts.label}"`)
    if (opts.placeholder) attrs.push(`    placeholder="${opts.placeholder}"`)
    if (opts.disabled === true) attrs.push('    :disabled="true"')
    if (opts.error === true) attrs.push('    :error="true"')
    
    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceDateRangePicker } from '@shared/alice-ui'

const selectedRange = ref<[string, string] | null>(['2026-06-01', '2026-06-07'])
</script>

<template>
  <AliceDateRangePicker${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados Básicos',
      wrapInCard: false,
      items: [
        { label: 'Rango Inicial Seleccionado', props: { modelValue: ['2026-06-01', '2026-06-07'], label: 'Rango Activo' } },
        { label: 'Vacío con Placeholder', props: { modelValue: null, label: 'Rango Vacío', placeholder: 'Selecciona rango de fechas' } },
      ],
    },
    {
      title: 'Estados de Control',
      wrapInCard: false,
      items: [
        { label: 'Estado Deshabilitado', props: { modelValue: ['2026-06-01', '2026-06-07'], label: 'Deshabilitado', disabled: true } },
        { label: 'Estado de Error', props: { modelValue: null, label: 'Error de Selección', error: true } },
      ],
    },
  ],
}
