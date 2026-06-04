import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const tooltipMeta: ComponentDoc = {
  name: 'AliceTooltip',
  description:
    'Componente de ayuda contextual flotante (tooltip) autoinicializado mediante Teleport. Se muestra en el hover del elemento hijo y soporta reposicionamiento automático relativo al scroll de la ventana.',
  category: 'Feedback',
  props: [
    {
      name: 'content',
      type: 'string',
      default: 'undefined',
      description: 'Texto o mensaje descriptivo que se muestra dentro del tooltip.',
    },
    {
      name: 'position',
      type: "'top' | 'bottom' | 'left' | 'right'",
      default: "'top'",
      description: 'Ubicación cardinal del tooltip respecto al elemento disparador.',
    },
    {
      name: 'maxWidth',
      type: 'string',
      default: "'280px'",
      description: 'Ancho máximo que puede tener la burbuja del tooltip.',
    },
  ],
  demoOptions: [
    { key: 'content', label: 'Mensaje contextual', type: 'text', value: 'Este es un mensaje de ayuda contextual rápida.' },
    {
      key: 'position',
      label: 'Posición',
      type: 'select',
      options: ['top', 'bottom', 'left', 'right'],
      value: 'top',
    },
    { key: 'maxWidth', label: 'Ancho Máximo', type: 'text', value: '250px' },
  ],
  codeTemplate: (opts) => {
    return `<AliceTooltip\n  content="${opts.content || 'Información de ayuda'}"\n  position="${opts.position || 'top'}"\n  max-width="${opts.maxWidth || '280px'}"\n>\n  <AliceButton variant="primary">Pasa el cursor</AliceButton>\n</AliceTooltip>`
  },
  showcaseSections: [
    {
      title: 'Ejemplos de Uso',
      wrapInCard: false,
      items: [
        {
          label: 'Galería de Tooltips',
          props: {},
        },
      ],
    },
  ],
}
