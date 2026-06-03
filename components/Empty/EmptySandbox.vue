<script setup lang="ts">
import { AliceEmpty, AliceButton, AliceFlex } from '@shared/alice-ui'
import { Inbox } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceFlex :expanded="true">
    <AliceEmpty
      v-bind="demoState"
      :icon="demoState.hasIcon ? Inbox : undefined"
    >
      <AliceButton variant="primary" size="sm">Crear Registro</AliceButton>
    </AliceEmpty>
  </AliceFlex>
</template>