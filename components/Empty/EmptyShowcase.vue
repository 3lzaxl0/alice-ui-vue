<script setup lang="ts">
import { AliceEmpty, AliceFlex } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true">
    <AliceEmpty v-bind="stateProps" />
  </AliceFlex>
</template>