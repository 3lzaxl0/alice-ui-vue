import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const signatureMeta: ComponentDoc = {
  name: 'AliceSignature',
  description: 'Un panel de firma digital de nivel profesional diseñado en Canvas HTML5. Admite trazos variables según la velocidad de dibujo, línea de guía personalizable, limpieza instantánea y exportación directa en formato Base64/PNG.',
  category: 'Entradas',
  props: [
    { name: 'width', type: 'number', default: '600', description: 'Resolución de ancho interno del lienzo de firma en píxeles.' },
    { name: 'height', type: 'number', default: '200', description: 'Resolución de alto interno del lienzo de firma en píxeles.' },
    { name: 'penColor', type: 'string', default: '"#0f172a"', description: 'Color del trazo/tinta del lapicero (código hexadecimal).' },
    { name: 'backgroundColor', type: 'string', default: '"#ffffff"', description: 'Color de fondo del lienzo.' },
    { name: 'guideLine', type: 'boolean', default: 'true', description: 'Muestra una línea punteada de guía horizontal para el trazo.' },
    { name: 'label', type: 'string', default: 'undefined', description: 'Etiqueta descriptiva que se coloca en la parte superior.' },
  ],
  demoOptions: [
    { key: 'label', label: 'Label', type: 'text', value: 'Firma de Conformidad' },
    { key: 'penColor', label: 'Pen Color', type: 'text', value: '#1d4ed8' },
    { key: 'guideLine', label: 'Show Guide Line', type: 'boolean', value: true },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    ref="signatureRef"`)
    if (opts.label) attrs.push(`    label="${opts.label}"`)
    if (opts.penColor) attrs.push(`    pen-color="${opts.penColor}"`)
    if (opts.guideLine === false) attrs.push('    :guide-line="false"')

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceSignature, AliceButton } from '@shared/alice-ui'

const signatureRef = ref<any>(null)

const handleClear = () => {
  signatureRef.value?.clear()
}

const handleSave = () => {
  const base64Image = signatureRef.value?.getSignatureImage()
  if (base64Image) {
    console.log('Imagen de Firma Base64:', base64Image)
  } else {
    alert('Por favor, realiza tu firma primero.')
  }
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <AliceSignature${attrsStr}/>
    <div class="flex gap-2 justify-end">
      <AliceButton variant="outline" size="sm" @click="handleClear">Reiniciar</AliceButton>
      <AliceButton variant="primary" size="sm" @click="handleSave">Guardar Firma</AliceButton>
    </div>
  </div>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes Visuales & Guías',
      wrapInCard: true,
      items: [
        { 
          label: 'Firma Estándar con Línea Guía', 
          props: { 
            label: 'Firma Autorizada', 
            guideLine: true 
          } 
        },
        { 
          label: 'Firma Limpia sin Línea Guía', 
          props: { 
            label: 'Firma de Contrato', 
            guideLine: false 
          } 
        },
      ],
    },
    {
      title: 'Personalización de Tinta (Pen Color)',
      wrapInCard: true,
      items: [
        { 
          label: 'Firma Tinta Azul (Estilo Formal)', 
          props: { 
            label: 'Firma del Abogado', 
            penColor: '#1d4ed8' 
          } 
        },
        { 
          label: 'Firma Tinta Verde (Estilo Moderno)', 
          props: { 
            label: 'Aprobación de Proyecto', 
            penColor: '#059669' 
          } 
        },
      ],
    },
  ],
}
