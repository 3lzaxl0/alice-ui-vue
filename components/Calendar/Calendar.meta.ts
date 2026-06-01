import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const calendarMeta: ComponentDoc = {
  name: 'AliceCalendar',
  description: 'Componente de calendario interactivo de vista mensual que sirve como base para selecciones de fechas, con soporte para atajos de teclado WAI-ARIA, límites de fecha (maxDate) y botón de retorno rápido a la fecha actual.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: 'string | null', default: 'null', description: 'Fecha seleccionada en formato estándar ISO YYYY-MM-DD (v-model).' },
    { name: 'maxDate', type: 'string | null', default: 'null', description: 'Fecha máxima permitida para su selección en formato ISO YYYY-MM-DD.' },
  ],
  demoOptions: [
    { key: 'modelValue', label: 'modelValue (Fecha)', type: 'text', value: '2026-06-01' },
    { key: 'maxDate', label: 'maxDate (Fecha Máxima)', type: 'text', value: '2026-06-30' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push('    v-model="selectedDate"')
    if (opts.maxDate) attrs.push(`    max-date="${opts.maxDate}"`)
    
    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceCalendar } from '@shared/alice-ui'

const selectedDate = ref(${opts.modelValue ? `'${opts.modelValue}'` : 'null'})
</script>

<template>
  <AliceCalendar${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Estados Básicos',
      wrapInCard: true,
      items: [
        { label: 'Fecha Inicial Seleccionada', props: { modelValue: '2026-06-01' } },
        { label: 'Sin Selección', props: { modelValue: null } },
      ],
    },
    {
      title: 'Límites de Selección',
      wrapInCard: true,
      items: [
        { label: 'Con Fecha Máxima (maxDate: 2026-06-15)', props: { modelValue: '2026-06-01', maxDate: '2026-06-15' } },
      ],
    },
  ],
}
