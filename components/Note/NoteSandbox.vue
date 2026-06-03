<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceNote, AliceFlex } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>
<template>
  <AliceFlex :expanded="true" justify="center">
    <AliceNote
      v-bind="demoState"
      class="max-w-md w-full"
    >
      {{ demoState.content || 'Este es el texto del bloque de notas interactivo.' }}
    </AliceNote>
  </AliceFlex>
</template>
