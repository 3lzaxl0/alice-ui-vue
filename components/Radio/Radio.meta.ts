import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const radioMeta: ComponentDoc = {
  name: 'AliceRadio',
  description: 'Un control de selección circular que permite al usuario seleccionar una opción exclusiva entre varias opciones del mismo grupo.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: 'boolean', default: 'false', description: 'Estado actual de selección (v-model).' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción con el control y le aplica estilos visuales inactivos.' },
    { name: 'id', type: 'string', default: 'undefined', description: 'Identificador único para el elemento input y asociación con la etiqueta.' },
    { name: 'label', type: 'string', default: 'undefined', description: 'Texto que acompaña al botón de radio. También se puede inyectar mediante el slot por defecto.' },
  ],
  demoOptions: [
    { key: 'label', label: 'Label', type: 'text', value: 'Seleccionar esta opción' },
    { key: 'modelValue', label: 'Selected (modelValue)', type: 'boolean', value: false },
    { key: 'disabled', label: 'Disabled', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push('    v-model="isRadioSelected"')
    if (opts.disabled) attrs.push('    :disabled="true"')
    if (opts.label) attrs.push(`    label="${opts.label}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceRadio } from '@shared/alice-ui'

const isRadioSelected = ref(${opts.modelValue ?? false})
</script>

<template>
  <AliceRadio${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados de Selección',
      items: [
        { label: 'No Seleccionado', props: { modelValue: false, label: 'Opción inactiva' } },
        { label: 'Seleccionado', props: { modelValue: true, label: 'Opción activa' } },
      ],
    },
    {
      title: 'Estados de Interacción',
      items: [
        { label: 'Deshabilitado No Seleccionado', props: { disabled: true, modelValue: false, label: 'Opción no disponible' } },
        { label: 'Deshabilitado Seleccionado', props: { disabled: true, modelValue: true, label: 'Opción obligatoria predeterminada' } },
      ],
    },
  ],
}
