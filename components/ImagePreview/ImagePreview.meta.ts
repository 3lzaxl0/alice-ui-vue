import type { ComponentDoc } from '../../types'

export const imagePreviewMeta: ComponentDoc = {
  name: 'AliceImagePreview',
  description:
    'Visor de imágenes avanzado y minimalista en modo modal. Incluye zoom con rueda del ratón y slider, rotación en ambos sentidos, modo pantalla completa, descarga directa, arrastre para desplazar y atajos de teclado. Independiente de AliceDialog para mayor control del comportamiento.',
  category: 'Presentación',
  props: [
    { name: 'show', type: 'boolean', default: 'false', description: 'Controla la visibilidad del visor. Soporta v-model:show.' },
    { name: 'src', type: 'string | null | undefined', default: 'undefined', description: 'URL o base64 de la imagen a visualizar.' },
    { name: 'title', type: 'string', default: "'Vista Previa de Imagen'", description: 'Título que aparece en la barra superior del visor.' },
    { name: 'downloadName', type: 'string', default: "'imagen'", description: 'Nombre base del archivo al descargar (sin extensión).' },
  ],
  demoOptions: [
    { key: 'show', label: 'Mostrar Vista Previa', type: 'boolean', value: false },
    {
      key: 'src',
      label: 'URL de Imagen',
      type: 'text',
      value: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80',
    },
    { key: 'title', label: 'Título del visor', type: 'text', value: 'Fotografía del Paisaje' },
    { key: 'downloadName', label: 'Nombre de descarga', type: 'text', value: 'paisaje' },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`  v-model:show="showPreview"`)
    attrs.push(`  src="${opts.src || ''}"`)
    if (opts.title) attrs.push(`  title="${opts.title}"`)
    if (opts.downloadName && opts.downloadName !== 'imagen') attrs.push(`  download-name="${opts.downloadName}"`)

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n' : ' '

    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceImagePreview, AliceButton } from '@shared/alice-ui'

const showPreview = ref(false)
<\/script>

<template>
  <AliceButton variant="primary" @click="showPreview = true">
    Abrir Visor de Imagen
  </AliceButton>

  <AliceImagePreview${attrsStr}/>
</template>`
  },
  showcaseSections: [
    {
      title: 'Visor de Imágenes Avanzado',
      wrapInCard: false,
      items: [
        {
          label: 'Galería interactiva con controles avanzados',
          props: {},
        },
      ],
    },
  ],
}
