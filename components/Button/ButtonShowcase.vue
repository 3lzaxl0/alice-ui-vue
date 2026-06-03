<script setup lang="ts">
import { AliceButton } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceButton v-bind="stateProps">
    <template v-if="(stateProps.size as string) !== 'icon' && (stateProps.size as string) !== 'icon-sm'">
      {{ slotContent || label }}
    </template>
  </AliceButton>
</template>