<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceSearchInput, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceSearchInput
      v-bind="stateProps"
      :id="stateProps.id || 'showcase-searchinput'"
      :model-value="stateProps.modelValue ?? null"
      :results="stateProps.results || []"
    />
  </AliceFlex>
</template>