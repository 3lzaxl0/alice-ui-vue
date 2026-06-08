<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceProgress } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <div class="w-full max-w-xl mx-auto py-8 px-4 flex flex-col gap-6">
    <AliceProgress
      :value="Number(demoState.value ?? 0)"
      :max="Number(demoState.max ?? 100)"
      :label="demoState.label"
      :show-percentage="demoState.showPercentage"
      :size="demoState.size"
      :variant="demoState.variant"
      :indeterminate="demoState.indeterminate"
      :animated="demoState.animated"
    />
  </div>
</template>
