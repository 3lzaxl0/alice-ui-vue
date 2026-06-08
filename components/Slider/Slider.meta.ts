import type { ComponentDoc } from '../../types'

export const sliderMeta: ComponentDoc = {
  name: 'AliceSlider',
  description:
    'Control deslizante (rango) para la selección de valores numéricos de forma interactiva. Permite configurar valores mínimos, máximos y pasos incrementales de forma adaptada a los esquemas de color de Alice UI.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: 'number', default: '0', description: 'El valor numérico seleccionado en el control.' },
    { name: 'min', type: 'number', default: '0', description: 'El valor mínimo permitido.' },
    { name: 'max', type: 'number', default: '100', description: 'El valor máximo permitido.' },
    { name: 'step', type: 'number', default: '1', description: 'El incremento de paso permitido al deslizar.' },
    { name: 'disabled', type: 'boolean', default: 'false', description: 'Deshabilita el control deslizante impidiendo la interacción.' },
    { name: 'variant', type: "'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral'", default: "'primary'", description: 'Variante de color semántico del indicador y control.' },
    { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Grosor y tamaño físico del track y del control.' },
  ],
  demoOptions: [
    { key: 'modelValue', label: 'Valor', type: 'text', value: 50 },
    { key: 'min', label: 'Mínimo', type: 'text', value: 0 },
    { key: 'max', label: 'Máximo', type: 'text', value: 100 },
    { key: 'step', label: 'Paso', type: 'text', value: 5 },
    { key: 'variant', label: 'Variante', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info', 'neutral'], value: 'primary' },
    { key: 'size', label: 'Tamaño', type: 'select', options: ['sm', 'md', 'lg'], value: 'md' },
    { key: 'disabled', label: 'Deshabilitado', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`  v-model="val"`)
    if (opts.min !== undefined && opts.min !== 0) attrs.push(`  :min="${opts.min}"`)
    if (opts.max !== undefined && opts.max !== 100) attrs.push(`  :max="${opts.max}"`)
    if (opts.step !== undefined && opts.step !== 1) attrs.push(`  :step="${opts.step}"`)
    if (opts.variant && opts.variant !== 'primary') attrs.push(`  variant="${opts.variant}"`)
    if (opts.size && opts.size !== 'md') attrs.push(`  size="${opts.size}"`)
    if (opts.disabled) attrs.push(`  disabled`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceSlider } from '@shared/alice-ui'

const val = ref(${opts.modelValue ?? 50})
<\/script>

<template>
  <AliceSlider${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variaciones de Colores y Tamaños',
      wrapInCard: true,
      items: [
        {
          label: 'Muestrario de Deslizadores',
          props: {},
        },
      ],
    },
  ],
}
