import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const imageUploadMeta: ComponentDoc = {
  name: 'AliceImageUpload',
  description: 'Un cargador de imágenes premium que admite carga única o múltiple, recorte con relaciones de aspecto ajustables, animaciones de carga, previsualización en pantalla completa (Lightbox) y eliminación rápida.',
  category: 'Entradas',
  props: [
    { name: 'modelValue', type: 'string | string[]', default: '""', description: 'URL de la imagen o lista de URLs cargadas (v-model para sincronización).' },
    { name: 'multiple', type: 'boolean', default: 'false', description: 'Permite seleccionar y mostrar múltiples imágenes cargadas.' },
    { name: 'label', type: 'string', default: 'undefined', description: 'Etiqueta de texto descriptiva sobre el control en mayúsculas.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Muestra un spinner y desactiva la interacción indicando progreso de carga.' },
    { name: 'aspectRatio', type: '"square" | "video" | "portrait"', default: '"square"', description: 'Controla la relación de aspecto física del contenedor de la imagen.' },
    { name: 'fullWidth', type: 'boolean', default: 'false', description: 'Hace que el contenedor ocupe todo el ancho disponible.' },
    { name: 'allowPreview', type: 'boolean', default: 'true', description: 'Habilita el botón de visualización con zoom Lightbox.' },
    { name: 'allowDelete', type: 'boolean', default: 'true', description: 'Habilita el botón para eliminar la imagen.' },
  ],
  demoOptions: [
    { key: 'label', label: 'Label', type: 'text', value: 'Foto de Portada' },
    { key: 'aspectRatio', label: 'Aspect Ratio', type: 'select', options: ['square', 'video', 'portrait'], value: 'square' },
    { key: 'loading', label: 'Loading State', type: 'boolean', value: false },
    { key: 'multiple', label: 'Multiple Images', type: 'boolean', value: false },
    { key: 'fullWidth', label: 'Full Width', type: 'boolean', value: false },
    { key: 'allowPreview', label: 'Allow Preview (Lightbox)', type: 'boolean', value: true },
    { key: 'allowDelete', label: 'Allow Delete', type: 'boolean', value: true },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    v-model="imageUrl"`)
    if (opts.label) attrs.push(`    label="${opts.label}"`)
    if (opts.multiple) attrs.push('    :multiple="true"')
    if (opts.loading) attrs.push('    :loading="true"')
    if (opts.fullWidth) attrs.push('    :fullWidth="true"')
    if (opts.aspectRatio && opts.aspectRatio !== 'square') attrs.push(`    aspect-ratio="${opts.aspectRatio}"`)
    if (opts.allowPreview === false) attrs.push('    :allow-preview="false"')
    if (opts.allowDelete === false) attrs.push('    :allow-delete="false"')

    const attrsStr = attrs.length > 0 ? '\n' + attrs.join('\n') + '\n  ' : ' '
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceImageUpload } from '@shared/alice-ui'

const imageUrl = ref('${opts.multiple ? '[]' : 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=300'}')

const handleSelect = (file: File) => {
  console.log('Archivo seleccionado:', file.name)
  // Aquí se realizaría la subida al servidor
}

const handleRemove = (url: string) => {
  console.log('Imagen eliminada:', url)
  imageUrl.value = ''
}
</script>

<template>
  <AliceImageUpload${attrsStr}
    @select="handleSelect"
    @remove="handleRemove"
  />
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes de Relación de Aspecto (Aspect Ratio)',
      wrapInCard: true,
      items: [
        { 
          label: 'Relación Cuadrada (1:1 - default)', 
          props: { 
            modelValue: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=300', 
            aspectRatio: 'square' 
          } 
        },
        { 
          label: 'Relación Video (16:9)', 
          props: { 
            modelValue: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=300', 
            aspectRatio: 'video' 
          } 
        },
        { 
          label: 'Relación Retrato (3:4)', 
          props: { 
            modelValue: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=300', 
            aspectRatio: 'portrait' 
          } 
        },
      ],
    },
    {
      title: 'Estados de Carga & Selección Múltiple',
      wrapInCard: true,
      items: [
        { 
          label: 'Estado de Carga (Loading)', 
          props: { 
            modelValue: '', 
            loading: true 
          } 
        },
        { 
          label: 'Selección Múltiple (Múltiples Fotos)', 
          props: { 
            multiple: true,
            modelValue: [
              'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=150',
              'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=151'
            ]
          } 
        },
      ],
    },
  ],
}
