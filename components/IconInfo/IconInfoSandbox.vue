<script setup lang="ts">
import { AliceIconInfo } from '@shared/alice-ui'
import { Calendar } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceIconInfo
    v-bind="demoState"
    :icon="demoState.hasIcon ? Calendar : undefined"
  />
</template>