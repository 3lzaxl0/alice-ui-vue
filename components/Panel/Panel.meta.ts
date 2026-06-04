import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const panelMeta: ComponentDoc = {
  name: 'AlicePanel',
  description: 'Contenedor estructural de secciones con cabecera coloreada por variante semántica, ícono opcional y soporte de colapso controlado o autónomo. Ideal para agrupar bloques de contenido dentro de formularios, configuraciones o vistas de detalle.',
  category: 'Contenedores',
  props: [
    { name: 'title', type: 'string', default: '—', description: 'Texto del título en la cabecera del panel. Requerido.' },
    { name: 'description', type: 'string', default: 'undefined', description: 'Texto descriptivo secundario debajo del título.' },
    { name: 'icon', type: 'Component', default: 'undefined', description: 'Ícono de Lucide o componente SVG que se muestra junto al título.' },
    { name: 'variant', type: 'primary | success | warning | error | info | gray', default: 'primary', description: 'Color semántico aplicado al borde exterior y al fondo de la cabecera.' },
    { name: 'bodyPadding', type: 'string', default: 'p-0', description: 'Clase CSS de padding aplicada al área de contenido (ej: p-4, px-6 py-4).' },
    { name: 'overflowVisible', type: 'boolean', default: 'true', description: 'Si es false, oculta el contenido que desborde el contenedor.' },
    { name: 'collapsible', type: 'boolean', default: 'false', description: 'Activa el botón de colapso en la cabecera para ocultar/mostrar el cuerpo.' },
    { name: 'defaultCollapsed', type: 'boolean', default: 'false', description: 'Estado inicial colapsado al montar el componente (sin v-model).' },
    { name: 'collapsed', type: 'boolean', default: 'undefined', description: 'Control externo del estado colapsado. Soporta v-model:collapsed.' },
  ],
  demoOptions: [
    { key: 'title', label: 'Título', type: 'text', value: 'Datos del Proyecto' },
    { key: 'description', label: 'Descripción', type: 'text', value: 'Información general del proyecto activo' },
    { key: 'variant', label: 'Variante', type: 'select', options: ['primary', 'success', 'warning', 'error', 'info', 'gray'], value: 'primary' },
    { key: 'bodyPadding', label: 'Body Padding', type: 'select', options: ['p-0', 'p-4', 'p-6', 'px-6 py-4'], value: 'p-4' },
    { key: 'collapsible', label: 'Colapsable', type: 'boolean', value: false },
    { key: 'defaultCollapsed', label: 'Colapsado por defecto', type: 'boolean', value: false },
  ],
  codeTemplate: (opts) => {
    const attrs: string[] = []
    attrs.push(`    title="${opts.title || 'Datos del Proyecto'}"`)
    if (opts.description) attrs.push(`    description="${opts.description}"`)
    if (opts.variant && opts.variant !== 'primary') attrs.push(`    variant="${opts.variant}"`)
    if (opts.bodyPadding && opts.bodyPadding !== 'p-0') attrs.push(`    body-padding="${opts.bodyPadding}"`)
    if (opts.collapsible === true) attrs.push(`    :collapsible="true"`)
    if (opts.defaultCollapsed === true) attrs.push(`    :default-collapsed="true"`)

    const attrsStr = '\n' + attrs.join('\n') + '\n  '

    return `<script setup lang="ts">
import { AlicePanel, AliceText } from '@shared/alice-ui'
</script>

<template>
  <AlicePanel${attrsStr}>
    <AliceText>
      Este es el cuerpo del panel. Aquí puedes colocar inputs, tablas, listas u otros componentes.
    </AliceText>
  </AlicePanel>
</template>`
  },
  showcaseSections: [
    {
      title: 'Variantes semánticas (variant)',
      wrapInCard: true,
      items: [
        { label: 'Primary', props: { title: 'Sección Principal', description: 'Variante por defecto', variant: 'primary', bodyPadding: 'p-4' } },
        { label: 'Success', props: { title: 'Operación Exitosa', description: 'Estado de éxito', variant: 'success', bodyPadding: 'p-4' } },
        { label: 'Warning', props: { title: 'Advertencia', description: 'Requiere atención', variant: 'warning', bodyPadding: 'p-4' } },
        { label: 'Error', props: { title: 'Error Detectado', description: 'Acción requerida', variant: 'error', bodyPadding: 'p-4' } },
        { label: 'Info', props: { title: 'Información', description: 'Solo lectura', variant: 'info', bodyPadding: 'p-4' } },
        { label: 'Gray', props: { title: 'Sección Neutral', description: 'Sin énfasis semántico', variant: 'gray', bodyPadding: 'p-4' } },
      ],
    },
    {
      title: 'Panel Colapsable (collapsible)',
      wrapInCard: true,
      items: [
        { label: 'Expandido', props: { title: 'Panel Expandido', description: 'Haz clic en la cabecera para colapsar', variant: 'primary', collapsible: true, bodyPadding: 'p-4' } },
        { label: 'Colapsado por defecto', props: { title: 'Panel Colapsado', description: 'Haz clic para expandir', variant: 'gray', collapsible: true, defaultCollapsed: true, bodyPadding: 'p-4' } },
      ],
    },
  ],
}
