<script setup lang="ts">
import { AliceIcon } from '@shared/alice-ui'
import { Calendar } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, unknown> }>()
</script>

<template>
  <AliceIcon
    v-bind="demoState"
    :icon="Calendar"
  />
</template>
