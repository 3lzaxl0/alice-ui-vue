<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { computed } from 'vue'
import { AliceActivityItem, AliceFlex } from '@shared/alice-ui'
import { Activity, CheckCircle2, XCircle, AlertCircle, Info } from 'lucide-vue-next'

const props = defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

const iconComponent = computed(() => {
  switch (props.stateProps.variant) {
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
      v-bind="stateProps"
      :icon="iconComponent"
      class="max-w-md w-full border border-slate-50 dark:border-slate-800"
    />
  </AliceFlex>
</template>
