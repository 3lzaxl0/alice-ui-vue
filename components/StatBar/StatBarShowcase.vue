<script setup lang="ts">
import { AliceStatBar, AliceStat, AliceFlex } from '@shared/alice-ui'
import { TrendingUp, Users } from 'lucide-vue-next'

defineProps<{ stateProps: Record<string, unknown>, slotContent?: string, label?: string }>()
</script>
<template>
  <AliceFlex :expanded="true">
    <AliceStatBar v-bind="stateProps">
      <AliceStat title="Ventas" value="$25,400" :icon="TrendingUp" variant="primary" />
      <AliceStat title="Clientes" value="840" :icon="Users" variant="info" />
    </AliceStatBar>
  </AliceFlex>
</template>