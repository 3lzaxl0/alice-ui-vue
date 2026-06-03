<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceDropdownMenu, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
const emit = defineEmits<{ updateProp: [key: string, value: any] }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceDropdownMenu
      v-bind="demoState"
      id="sandbox-dropdownmenu"
      :model-value="demoState.modelValue ?? null"
      :options="[
        { label: 'Editar Perfil', value: 'opcion-1' },
        { label: 'Configuración', value: 'opcion-2' },
        { label: 'Cerrar Sesión', value: 'opcion-3' }
      ]"
      @update:model-value="emit('updateProp', 'modelValue', $event)"
    />
  </AliceFlex>
</template>