<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceContextMenu, AliceFlex, AliceEmpty } from '@shared/alice-ui'
import { Edit2, Copy, Trash2, MousePointerClick } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()

const testOptions = [
  { label: 'Editar Elemento', value: 'edit', icon: Edit2 },
  { label: 'Duplicar Registro', value: 'copy', icon: Copy },
  { label: 'Eliminar Registro', value: 'delete', icon: Trash2 }
]
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceContextMenu
      v-bind="demoState"
      :options="testOptions"
      @select="emit('updateProp', 'selectedValue', $event)"
      class="max-w-sm"
    >
      <AliceEmpty
        :icon="MousePointerClick"
        title="Clic derecho"
        description="Haz clic derecho sobre este contenedor para ver las acciones disponibles."
        class="cursor-context-menu select-none w-full"
      />
    </AliceContextMenu>
  </AliceFlex>
</template>
