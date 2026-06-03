<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceMultiSelect, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceMultiSelect
      v-bind="stateProps"
      :id="stateProps.id || 'showcase-multiselect'"
      :model-value="stateProps.modelValue ?? []"
      :options="stateProps.options || []"
    />
  </AliceFlex>
</template>