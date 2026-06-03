<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { computed } from 'vue'
import { AliceSectionHeader } from '@shared/alice-ui'
import { Building2, User, Settings, AlertCircle, Info, ShieldAlert } from 'lucide-vue-next'

const props = defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

const iconComponent = computed(() => {
  switch (props.stateProps.variant) {
    case 'primary': return User
    case 'success': return Building2
    case 'warning': return AlertCircle
    case 'info': return Info
    case 'error': return ShieldAlert
    default: return Settings
  }
})
</script>

<template>
  <AliceSectionHeader
    v-bind="stateProps"
    :icon="iconComponent"
    class="w-full"
  />
</template>
