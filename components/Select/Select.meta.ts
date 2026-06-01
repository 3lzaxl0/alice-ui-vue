import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const selectMeta: ComponentDoc = {
  name: 'AliceSelect',
  description: 'Un menú desplegable de selección única moderno y robusto. Cuenta con posicionamiento inteligente auto-ajustable en pantalla (Teleport), navegación por teclado completa (WAI-ARIA compatible), soporte de deshabilitado, estados de error y función opcional de borrado rápido.',
  category: 'Entradas',
  props: [
    { name: 'id', type: 'string', default: 'undefined', description: 'Identificador único requerido para asociar el botón desplegable con la etiqueta.' },
    { name: 'modelValue', type: 'string | number | null', default: 'null', description: 'Valor seleccionado (v-model para sincronización de estado).' },
    { name: 'options', type: 'Option[]', default: '[]', description: 'Lista de opciones de tipo { label: string, value: string | number }.' },
    { name: 'label', type: 'string', default: 'undefined', description: 'Texto descriptivo que se coloca por encima del control.' },
    { name: 'placeholder', type: 'string', default: '"Seleccionar..."', description: 'Mensaje temporal cuando no hay ninguna opción seleccionada.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la apertura del menú y la interacción con el control.' },
    { name: 'clearable', type: 'boolean', default: 'false', description: 'Muestra un botón en forma de X para limpiar la selección actual.' },
    { name: 'error', type: 'boolean | string', default: 'false', description: 'Indica un estado de error visual o un mensaje de error directo.' },
    { name: 'errorMessage', type: 'string', default: 'undefined', description: 'Mensaje de error explícito que se muestra bajo el control.' },
    { name: 'helperText', type: 'string', default: 'undefined', description: 'Texto de ayuda descriptivo adicional.' },
  ],
  demoOptions: [
    { key: 'label', label: 'Label', type: 'text', value: 'País de Residencia' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', value: 'Selecciona tu país...' },
    { key: 'modelValue', label: 'Selected Value', type: 'select', options: ['pe', 'mx', 'co', 'cl', 'us'], value: 'pe' },
    { key: 'clearable', label: 'Clearable', type: 'boolean', value: true },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
    { key: 'error', label: 'Error', type: 'boolean', value: false },
    { key: 'errorMessage', label: 'Error Message', type: 'text', value: '' },
    { key: 'helperText', label: 'Helper Text', type: 'text', value: 'Selecciona tu país para ajustar la moneda e impuestos.' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    id="select-demo"`)
    attrs.push(`    v-model="selectedCountry"`)
    attrs.push('    :options="countryOptions"')
    if (opts.label) attrs.push(`    label="${opts.label}"`)
    if (opts.placeholder) attrs.push(`    placeholder="${opts.placeholder}"`)
    if (opts.clearable) attrs.push('    :clearable="true"')
    if (opts.disabled) attrs.push('    :disabled="true"')
    if (opts.error) attrs.push('    :error="true"')
    if (opts.errorMessage) attrs.push(`    error-message="${opts.errorMessage}"`)
    if (opts.helperText) attrs.push(`    helper-text="${opts.helperText}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceSelect } from '@shared/alice-ui'

const selectedCountry = ref(${opts.modelValue ? `'${opts.modelValue}'` : 'null'})
const countryOptions = [
  { label: 'Perú', value: 'pe' },
  { label: 'México', value: 'mx' },
  { label: 'Colombia', value: 'co' },
  { label: 'Chile', value: 'cl' },
  { label: 'Estados Unidos', value: 'us' }
]
</script>

<template>
  <AliceSelect${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes Visuales & Estados',
      wrapInCard: false,
      items: [
        { label: 'Predeterminado (Default)', props: { id: 'sel-1', modelValue: null, placeholder: 'Selecciona una alternativa...', options: [{ label: 'Opción A', value: 'a' }, { label: 'Opción B', value: 'b' }] } },
        { label: 'Valor Seleccionado', props: { id: 'sel-2', modelValue: 'mx', options: [{ label: 'Perú', value: 'pe' }, { label: 'México', value: 'mx' }, { label: 'Colombia', value: 'co' }] } },
        { label: 'Con Botón Limpiador (Clearable)', props: { id: 'sel-3', modelValue: 'co', clearable: true, options: [{ label: 'Perú', value: 'pe' }, { label: 'México', value: 'mx' }, { label: 'Colombia', value: 'co' }] } },
        { label: 'Estado de Error con Mensaje', props: { id: 'sel-4', modelValue: null, error: true, errorMessage: 'La selección de país es requerida.', options: [{ label: 'Perú', value: 'pe' }, { label: 'México', value: 'mx' }] } },
      ],
    },
    {
      title: 'Estados de Control',
      wrapInCard: false,
      items: [
        { label: 'Deshabilitado Vacío', props: { id: 'sel-d1', modelValue: null, disabled: true, options: [] } },
        { label: 'Deshabilitado con Valor', props: { id: 'sel-d2', modelValue: 'us', disabled: true, options: [{ label: 'Estados Unidos', value: 'us' }] } },
      ],
    },
  ],
}
