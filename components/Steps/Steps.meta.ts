import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const stepsMeta: ComponentDoc = {
  name: 'AliceSteps',
  description: 'Un indicador de progreso o asistente (stepper) premium y responsivo. Permite mostrar flujos secuenciales y procesos estructurados en varios pasos, con estados de completado (Check), activo y pendiente.',
  category: 'Presentación',
  props: [
    { name: 'steps', type: 'StepItem[]', default: '[]', description: 'Lista de pasos ordenados de tipo { label: string, description?: string }.' },
    { name: 'modelValue', type: 'number', default: 'undefined', description: 'Índice de paso activo (basado en 0, v-model para sincronización).' },
    { name: 'variant', type: '"primary" | "success" | "warning" | "error" | "info"', default: '"primary"', description: 'Color semántico de los pasos completados y activos.' },
  ],
  demoOptions: [
    { key: 'modelValue', label: 'Current Step', type: 'select', options: ['0', '1', '2', '3'], value: '1' },
    { key: 'variant', label: 'Variant Color', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info'], value: 'primary' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    v-model="currentStep"`)
    attrs.push('    :steps="stepsList"')
    if (opts.variant && opts.variant !== 'primary') attrs.push(`    variant="${opts.variant}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceSteps } from '@shared/alice-ui'

const currentStep = ref(${opts.modelValue || 0})
const stepsList = [
  { label: 'Carrito', description: 'Revisión de productos' },
  { label: 'Envío', description: 'Dirección de entrega' },
  { label: 'Pago', description: 'Método de pago seguro' },
  { label: 'Confirmación', description: 'Resumen de compra' }
]
</script>

<template>
  <AliceSteps${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variaciones Semánticas (Variants)',
      wrapInCard: true,
      items: [
        { 
          label: 'Progreso Clásico (Primary)', 
          props: { 
            modelValue: 2, 
            variant: 'primary',
            steps: [
              { label: 'Paso 1' }, 
              { label: 'Paso 2' }, 
              { label: 'Paso 3' }, 
              { label: 'Paso 4' }
            ] 
          } 
        },
        { 
          label: 'Progreso Exitoso (Success)', 
          props: { 
            modelValue: 3, 
            variant: 'success',
            steps: [
              { label: 'Paso 1' }, 
              { label: 'Paso 2' }, 
              { label: 'Paso 3' }, 
              { label: 'Paso 4' }
            ] 
          } 
        },
      ],
    },
    {
      title: 'Descripciones Detalladas & Flujos',
      wrapInCard: true,
      items: [
        { 
          label: 'Pasos con Subtítulo explicativo', 
          props: { 
            modelValue: 1, 
            variant: 'info',
            steps: [
              { label: 'Cuenta', description: 'Registro inicial' },
              { label: 'Perfil', description: 'Completar información' },
              { label: 'Seguridad', description: 'Verificar credenciales' }
            ] 
          } 
        },
      ],
    },
  ],
}
