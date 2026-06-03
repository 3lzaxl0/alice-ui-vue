<script setup lang="ts">
import { AliceBadge } from '@shared/alice-ui'
import { Sparkles } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceBadge
    v-bind="demoState"
    :label="(demoState.slotContent as string) ?? 'En Proceso'"
    :icon="demoState.hasIcon ? Sparkles : undefined"
  />
</template>