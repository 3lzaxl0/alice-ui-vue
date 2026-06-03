<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { computed } from 'vue'
import { AliceActivityItem, AliceFlex } from '@shared/alice-ui'
import { Activity, CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-vue-next'

const props = defineProps<{ demoState: Record<string, any> }>()

const iconComponent = computed(() => {
  switch (props.demoState.variant) {
    case 'success': return CheckCircle2
    case 'error': return XCircle
    case 'warning': return AlertCircle
    case 'info': return Info
    default: return Activity
  }
})
</script>
<template>
  <AliceFlex :expanded="true" justify="center" class="w-full">
    <AliceActivityItem
      v-bind="demoState"
      :icon="iconComponent"
      class="max-w-md w-full border border-slate-100 dark:border-slate-800"
    />
  </AliceFlex>
</template>
