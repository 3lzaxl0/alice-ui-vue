<script setup lang="ts">
import { AliceButton } from '@shared/alice-ui'
import { CircleCheckBig } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceButton
    v-bind="demoState"
    :icon="demoState.hasIcon ? CircleCheckBig : undefined"
    :icon-size="Number(demoState.iconSize || 20)"
  >
    <template v-if="demoState.size !== 'icon' && demoState.size !== 'icon-sm'">
      {{ demoState.slotContent ?? 'Confirmar Acción' }}
    </template>
  </AliceButton>
</template>