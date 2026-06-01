import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const searchInputMeta: ComponentDoc = {
  name: 'AliceSearchInput',
  description: 'Un control de entrada de búsqueda inteligente y difusa. Cuenta con guardado automático de búsquedas recientes persistidas en localStorage, visualizador de coincidencias de caracteres resaltados en tiempo real, soporte para consultas locales o asíncronas debounced y estados de carga y error.',
  category: 'Entradas',
  props: [
    { name: 'id', type: 'string (Requerido)', default: 'undefined', description: 'Identificador único requerido para accesibilidad y vinculación de etiquetas.' },
    { name: 'label', type: 'string', default: 'undefined', description: 'Texto explicativo colocado por encima del buscador.' },
    { name: 'modelValue', type: 'Result | null', default: 'null', description: 'Elemento de resultado seleccionado: { label: string; value: string | number; description?: string } (v-model para sincronización).' },
    { name: 'results', type: 'Result[]', default: '[]', description: 'Colección de opciones de resultados disponibles para el filtrado.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Activa un spinner de carga circular en lugar de la lupa de búsqueda.' },
    { name: 'localSearch', type: 'boolean', default: 'true', description: 'Habilita el filtrado difuso interno del componente en base a la propiedad results.' },
    { name: 'placeholder', type: 'string', default: '"Buscar..."', description: 'Texto informativo dentro del campo vacío.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la edición e interacción con el buscador.' },
    { name: 'clearable', type: 'boolean', default: 'true', description: 'Muestra un botón de cruz (X) para restablecer la consulta.' },
    { name: 'error', type: 'boolean | string', default: 'false', description: 'Indica un estado de error visual o un mensaje de error directo.' },
    { name: 'errorMessage', type: 'string', default: 'undefined', description: 'Mensaje de error descriptivo inyectado debajo del control.' },
    { name: 'helperText', type: 'string', default: 'undefined', description: 'Texto secundario de ayuda o descripción.' },
    { name: 'persistentKey', type: 'string', default: 'undefined', description: 'Clave única para persistir búsquedas recientes en localStorage.' },
    { name: 'maxRecent', type: 'number', default: '5', description: 'Cantidad máxima de búsquedas recientes persistidas a retener.' },
    { name: 'minChars', type: 'number', default: '0', description: 'Mínimo de caracteres requeridos para disparar el evento de búsqueda.' },
    { name: 'debounceMs', type: 'number', default: '0', description: 'Tiempo de retardo (debounce) en milisegundos para emitir el evento search.' },
    { name: 'readonly', type: 'boolean', default: 'false', description: 'Mantiene el campo en modo solo lectura.' },
  ],
  demoOptions: [
    { key: 'label', label: 'Label', type: 'text', value: 'Buscar Empleado' },
    { key: 'placeholder', label: 'Placeholder', type: 'text', value: 'Busca por nombre o cargo...' },
    { key: 'loading', label: 'Loading', type: 'boolean', value: false },
    { key: 'clearable', label: 'Clearable', type: 'boolean', value: true },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
    { key: 'error', label: 'Error', type: 'boolean', value: false },
    { key: 'errorMessage', label: 'Error Message', type: 'text', value: '' },
    { key: 'helperText', label: 'Helper Text', type: 'text', value: 'Escribe al menos dos letras para iniciar el autocompletado.' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    id="search-input-demo"`)
    attrs.push(`    v-model="selectedUser"`)
    attrs.push('    :results="usersResults"')
    if (opts.label) attrs.push(`    label="${opts.label}"`)
    if (opts.placeholder) attrs.push(`    placeholder="${opts.placeholder}"`)
    if (opts.loading) attrs.push('    :loading="true"')
    if (opts.clearable === false) attrs.push('    :clearable="false"')
    if (opts.disabled) attrs.push('    :disabled="true"')
    if (opts.error) attrs.push('    :error="true"')
    if (opts.errorMessage) attrs.push(`    error-message="${opts.errorMessage}"`)
    if (opts.helperText) attrs.push(`    helper-text="${opts.helperText}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceSearchInput } from '@shared/alice-ui'

const selectedUser = ref(null)
const usersResults = ref([
  { label: 'Alberto Aguirre', value: 1, description: 'Diseñador UI/UX' },
  { label: 'Stefany Coarita', value: 2, description: 'Desarrolladora Frontend' },
  { label: 'Monica Alejo', value: 3, description: 'Ingeniero de Software' },
  { label: 'Alice Aguirre', value: 4, description: 'Product Manager' }
])
</script>

<template>
  <AliceSearchInput${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados del Buscador',
      wrapInCard: false,
      items: [
        {
          label: 'Vacío con Autocompletado (LocalSearch)',
          props: {
            id: 'search-1',
            modelValue: null,
            placeholder: 'Escribe para filtrar...',
            results: [
              { label: 'Alberto Aguirre', value: 1, description: 'Diseñador UI/UX' },
              { label: 'Stefany Coarita', value: 2, description: 'Desarrolladora Frontend' },
              { label: 'Monica Alejo', value: 3, description: 'Ingeniero de Software' },
            ],
          },
        },
        {
          label: 'Estado de Carga (Loading)',
          props: {
            id: 'search-2',
            modelValue: null,
            loading: true,
            placeholder: 'Realizando búsqueda remota...',
            results: [],
          },
        },
        {
          label: 'Error con Mensaje Directo',
          props: {
            id: 'search-3',
            modelValue: null,
            error: true,
            errorMessage: 'La conexión con el servicio ha fallado.',
            results: [],
          },
        },
      ],
    },
    {
      title: 'Estados de Bloqueo',
      wrapInCard: false,
      items: [
        {
          label: 'Deshabilitado',
          props: {
            id: 'search-d1',
            modelValue: null,
            disabled: true,
            placeholder: 'Servicio inactivo',
            results: [],
          },
        },
        {
          label: 'Solo Lectura (Readonly)',
          props: {
            id: 'search-d2',
            modelValue: { label: 'Monica Alejo', value: 3 },
            readonly: true,
            results: [],
          },
        },
      ],
    },
  ],
}
