<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceInput, AliceFlex } from '@shared/alice-ui'
import { Mail } from 'lucide-vue-next'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceInput
      v-bind="stateProps"
      :id="stateProps.id || 'showcase-input'"
      :model-value="stateProps.modelValue ?? ''"
      :icon="stateProps.type === 'email' ? Mail : undefined"
    />
  </AliceFlex>
</template>