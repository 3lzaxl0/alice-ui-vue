<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSectionHeader, AliceFlex } from '@shared/alice-ui'
import { Building2 } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceFlex :expanded="true" justify="center" class="w-full">
    <AliceSectionHeader
      v-bind="demoState"
      :icon="Building2"
      class="max-w-md w-full"
    />
  </AliceFlex>
</template>
