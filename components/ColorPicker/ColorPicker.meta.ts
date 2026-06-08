import type { ComponentDoc } from '../../types'

export const colorPickerMeta: ComponentDoc = {
  name: 'AliceColorPicker',
  description:
    'Componente de selección de color como control de entrada de formulario. Permite vincular un valor hexadecimal con v-model, ofrecer paletas personalizadas y ajustar tamaños.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: 'string', default: "'#3b82f6'", description: 'Color seleccionado en formato hexadecimal (v-model).' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita la interacción con el selector.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Tamaño del botón del selector de color.' },
    { name: 'presets', type: 'string[]', default: '[]', description: 'Arreglo de colores hexadecimales para mostrar como ajustes preestablecidos rápidos.' },
  ],
  demoOptions: [
    { key: 'modelValue', label: 'Color (HEX)', type: 'text', value: '#3b82f6' },
    { key: 'size', label: 'Tamaño', type: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    { key: 'disabled', label: 'Deshabilitado', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`  v-model="color"`)
    if (opts.size && opts.size !== 'md') attrs.push(`  size="${opts.size}"`)
    if (opts.disabled) attrs.push(`  disabled`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceColorPicker } from '@shared/alice-ui'

const color = ref('${opts.modelValue || '#3b82f6'}')
<\/script>

<template>
  <AliceColorPicker${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Muestrario de Selector de Color Aislado',
      wrapInCard: true,
      items: [
        {
          label: 'Selector de Color Estándar',
          props: {},
        },
      ],
    },
  ],
}
