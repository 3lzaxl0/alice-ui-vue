<script setup lang="ts">
import { AliceStatBar, AliceStat, AliceFlex } from '@shared/alice-ui'
import { TrendingUp, Calendar, Sparkles } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceFlex :expanded="true">
    <AliceStatBar v-bind="demoState">
      <AliceStat title="Ingresos" value="$12,450.00" :icon="TrendingUp" variant="primary" />
      <AliceStat title="Usuarios Activos" value="1,204" :icon="Calendar" variant="success" />
      <AliceStat title="Conversión" value="2.4%" :icon="Sparkles" variant="info" />
    </AliceStatBar>
  </AliceFlex>
</template>