<script setup lang="ts">
import { AliceStat, AliceFlex } from '@shared/alice-ui'
import { TrendingUp } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, unknown> }>()
</script>
<template>
  <AliceFlex :expanded="true">
    <AliceStat
      v-bind="demoState"
      :icon="demoState.hasIcon ? TrendingUp : undefined"
    >
      <template #suffix>USD</template>
      <template v-if="demoState.hasFooter" #footer>
        {{ demoState.footerText }}
      </template>
    </AliceStat>
  </AliceFlex>
</template>