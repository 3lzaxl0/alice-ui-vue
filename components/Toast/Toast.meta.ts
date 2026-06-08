import type { ComponentDoc } from '../../types'

export const toastMeta: ComponentDoc = {
  name: 'AliceToast',
  description:
    'Sistema global de notificaciones flotantes (Toasts). Se monta una única vez a nivel de layout y proporciona la función `addAliceToast()` para emitir alertas temporales de éxito, información, advertencias o errores.',
  category: 'Feedback',
  props: [],
  demoOptions: [
    { key: 'title', label: 'Título del Toast', type: 'text', value: 'Operación Exitosa' },
    { key: 'message', label: 'Mensaje descriptivo', type: 'text', value: 'Los datos se han guardado correctamente en el servidor.' },
    {
      key: 'type',
      label: 'Tipo de Alerta',
      type: 'select',
      options: ['success', 'info', 'warning', 'error', 'neutral'],
      value: 'success',
    },
    { key: 'duration', label: 'Duración (ms)', type: 'text', value: '5000' },
  ],
  codeTemplate: (opts) => {
    return `import { addAliceToast } from '@shared/alice-ui'

// Disparar una notificación desde cualquier parte del código
addAliceToast({
  title: "${opts.title || 'Título'}",
  message: "${opts.message || 'Mensaje de notificación'}",
  type: "${opts.type || 'info'}",
  duration: ${opts.duration ? Number(opts.duration) : 5000}
})`
  },
  showcaseSections: [
    {
      title: 'Notificaciones por Tipo',
      wrapInCard: false,
      items: [
        {
          label: 'Galería de Notificaciones',
          props: {},
        },
      ],
    },
  ],
}
