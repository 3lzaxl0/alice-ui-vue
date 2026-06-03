<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceContextMenu, AliceFlex, AliceEmpty } from '@shared/alice-ui'
import { MousePointerClick } from 'lucide-vue-next'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceContextMenu
      v-bind="stateProps"
      :options="stateProps.options || []"
      class="max-w-sm"
    >
      <AliceEmpty
        :icon="MousePointerClick"
        :title="label || 'Clic Derecho'"
        description="Haz clic derecho para desplegar las opciones de este estado."
        class="cursor-context-menu select-none w-full"
      />
    </AliceContextMenu>
  </AliceFlex>
</template>
