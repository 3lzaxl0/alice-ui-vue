<script setup lang="ts">
import { AliceStat, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex class="flex-1 min-w-[240px] max-w-[320px]">
    <AliceStat v-bind="stateProps">
      <template v-if="slotContent" #suffix>{{ slotContent }}</template>
    </AliceStat>
  </AliceFlex>
</template>