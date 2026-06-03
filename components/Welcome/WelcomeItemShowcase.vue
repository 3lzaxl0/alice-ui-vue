<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { computed } from 'vue'
import { AliceWelcomeItem } from '@shared/alice-ui'
import { FolderGit2, LayoutDashboard, Mail, AlertCircle, Info, XCircle } from 'lucide-vue-next'

const props = defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

const iconComponent = computed(() => {
  switch (props.stateProps.color) {
    case 'primary': return FolderGit2
    case 'success': return Mail
    case 'warning': return AlertCircle
    case 'info': return Info
    case 'error': return XCircle
    default: return LayoutDashboard
  }
})
</script>

<template>
  <AliceWelcomeItem
    v-bind="stateProps"
    :icon="iconComponent"
    class="w-full sm:max-w-[240px]"
  />
</template>
