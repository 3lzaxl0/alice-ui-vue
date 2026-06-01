import type { ComponentDoc } from '@features/documentation/domain/entities/component-doc.entity'

export const contextMenuMeta: ComponentDoc = {
  name: 'AliceContextMenu',
  description: 'Un contenedor que intercepta el clic derecho (context menu) para mostrar un menú de opciones emergente y contextual flotante de diseño premium. Se auto-posiciona de forma inteligente y utiliza Teleport.',
  category: 'Entradas',
  props: [
    { name: 'options', type: 'ContextMenuOption[]', default: '[]', description: 'Lista de opciones de tipo { label: string, value: string | number, icon?: Component }.' },
  ],
  demoOptions: [
    // La demo interactiva puede mostrar el menú contextual
  ],
  codeTemplate: () => {
    return `<script setup lang="ts">
import { ref } from 'vue'
import { AliceContextMenu, AliceEmpty } from '@shared/alice-ui'
import { Edit2, Copy, Trash2, MousePointerClick } from 'lucide-vue-next'

const menuOptions = [
  { label: 'Editar elemento', value: 'edit', icon: Edit2 },
  { label: 'Duplicar registro', value: 'duplicate', icon: Copy },
  { label: 'Eliminar permanentemente', value: 'delete', icon: Trash2 }
]

const handleAction = (val: string | number) => {
  alert(\`Opción seleccionada: \${val}\`)
}
</script>

<template>
  <AliceContextMenu :options="menuOptions" @select="handleAction">
    <AliceEmpty
      :icon="MousePointerClick"
      title="Área de interacción"
      description="Haz clic derecho en este recuadro para abrir el menú de opciones contextual."
    />
  </AliceContextMenu>
</template>`
  },
  showcaseSections: [
    {
      title: 'Demostraciones Contextuales',
      wrapInCard: false,
      items: [
        {
          label: 'Menú Contextual en Área de Trabajo',
          props: {
            options: [
              { label: 'Editar', value: 'edit' },
              { label: 'Copiar', value: 'copy' },
              { label: 'Eliminar', value: 'delete' }
            ]
          }
        },
        {
          label: 'Menú Contextual Vacío',
          props: {
            options: []
          }
        }
      ]
    }
  ]
}
