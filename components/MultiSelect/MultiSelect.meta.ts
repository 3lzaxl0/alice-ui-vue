import type { ComponentDoc } from '../../types'

export const multiSelectMeta: ComponentDoc = {
  name: 'AliceMultiSelect',
  description: 'Un selector múltiple avanzado y altamente interactivo con scroll virtual integrado para miles de opciones. Permite filtrar en tiempo real con búsqueda difusa pre-indexada (fuzzy match), selección masiva O(1) (Seleccionar Todos fijo en cabecera), borrado rápido de elementos y diseño adaptativo fluido incluso en dispositivos de bajo rendimiento.',
  category: 'Entradas',
  props: [
    { name: 'id', type: 'string', default: 'undefined', description: 'Identificador único del componente, requerido para accesibilidad.' },
    { name: 'modelValue', type: '(string | number)[]', default: '[]', description: 'Arreglo con los valores de las opciones seleccionadas (v-model para sincronización).' },
    { name: 'options', type: 'Option[]', default: '[]', description: 'Lista de opciones disponibles: { label: string, value: string | number }.' },
    { name: 'label', type: 'string', default: 'undefined', description: 'Etiqueta de texto colocada encima del control.' },
    { name: 'placeholder', type: 'string', default: '"Seleccionar..."', description: 'Texto que se muestra cuando no hay elementos seleccionados.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción con el control y la apertura del panel.' },
    { name: 'required', type: 'boolean', default: 'false', description: 'Indica si el campo es obligatorio.' },
    { name: 'enableSelectAll', type: 'boolean', default: 'false', description: 'Muestra una opción superior para seleccionar/deseleccionar todos los elementos a la vez.' },
    { name: 'searchable', type: 'boolean', default: 'false', description: 'Habilita un campo de entrada para filtrar las opciones dinámicamente mediante coincidencia inteligente.' },
    { name: 'error', type: 'boolean | string', default: 'false', description: 'Indica si el componente está en estado de error visual o contiene un mensaje explícito.' },
    { name: 'errorMessage', type: 'string', default: 'undefined', description: 'Mensaje de error que se renderiza debajo del componente.' },
    { name: 'helperText', type: 'string', default: 'undefined', description: 'Texto de asistencia adicional de baja jerarquía.' },
  ],
  demoOptions: [
    { key: 'label', label: 'Label', type: 'text', value: 'Tecnologías y Frameworks' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', value: 'Selecciona tecnologías...' },
    { key: 'searchable', label: 'Searchable (Búsqueda)', type: 'boolean', value: true },
    { key: 'enableSelectAll', label: 'Enable Select All', type: 'boolean', value: true },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
    { key: 'error', label: 'Error', type: 'boolean', value: false },
    { key: 'errorMessage', label: 'Error Message', type: 'text', value: '' },
    { key: 'helperText', label: 'Helper Text', type: 'text', value: 'Puedes seleccionar múltiples opciones o usar el buscador integrado.' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    id="multiselect-demo"`)
    attrs.push(`    v-model="selectedTools"`)
    attrs.push('    :options="techOptions"')
    if (opts.label) attrs.push(`    label="${opts.label}"`)
    if (opts.placeholder) attrs.push(`    placeholder="${opts.placeholder}"`)
    if (opts.searchable) attrs.push('    :searchable="true"')
    if (opts.enableSelectAll) attrs.push('    :enable-select-all="true"')
    if (opts.disabled) attrs.push('    :disabled="true"')
    if (opts.error) attrs.push('    :error="true"')
    if (opts.errorMessage) attrs.push(`    error-message="${opts.errorMessage}"`)
    if (opts.helperText) attrs.push(`    helper-text="${opts.helperText}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceMultiSelect } from '@shared/alice-ui'

const selectedTools = ref(['vue', 'ts'])
const techOptions = [
  { label: 'Vue.js', value: 'vue' },
  { label: 'TypeScript', value: 'ts' },
  { label: 'Tailwind CSS', value: 'tailwind' },
  { label: 'Vite', value: 'vite' },
  { label: 'GraphQL', value: 'graphql' }
]
</script>

<template>
  <AliceMultiSelect${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados de Selección & Características',
      wrapInCard: false,
      items: [
        {
          label: 'Vacío con Búsqueda (Searchable)',
          props: {
            id: 'ms-1',
            modelValue: [],
            placeholder: 'Buscar herramientas...',
            searchable: true,
            options: [
              { label: 'Vue.js', value: 'vue' },
              { key: 'react', label: 'React', value: 'react' },
              { label: 'Angular', value: 'angular' },
              { label: 'Svelte', value: 'svelte' },
            ],
          },
        },
        {
          label: 'Selección Parcial con Seleccionar Todo',
          props: {
            id: 'ms-2',
            modelValue: ['vue'],
            enableSelectAll: true,
            options: [
              { label: 'Vue.js', value: 'vue' },
              { label: 'TypeScript', value: 'ts' },
              { label: 'Vite', value: 'vite' },
            ],
          },
        },
        {
          label: 'Alto Volumen — 2,000 opciones (Virtual Scroll + Búsqueda Fuzzy O(1))',
          props: {
            id: 'ms-stress-2000',
            modelValue: ['emp-1', 'emp-2'],
            placeholder: 'Buscar entre 2,000 colaboradores...',
            searchable: true,
            enableSelectAll: true,
            stressCount: 2000,
          },
        },
        {
          label: 'Estado de Error con Mensaje',
          props: {
            id: 'ms-3',
            modelValue: [],
            error: true,
            errorMessage: 'Debes seleccionar al menos una tecnología.',
            options: [
              { label: 'Vue.js', value: 'vue' },
              { label: 'TypeScript', value: 'ts' },
            ],
          },
        },
      ],
    },
    {
      title: 'Estados de Bloqueo',
      wrapInCard: false,
      items: [
        {
          label: 'Deshabilitado sin Selección',
          props: {
            id: 'ms-d1',
            modelValue: [],
            disabled: true,
            options: [],
          },
        },
        {
          label: 'Deshabilitado con Selección',
          props: {
            id: 'ms-d2',
            modelValue: ['vue', 'ts'],
            disabled: true,
            options: [
              { label: 'Vue.js', value: 'vue' },
              { label: 'TypeScript', value: 'ts' },
            ],
          },
        },
      ],
    },
  ],
}
