<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceFlex, AliceNote } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <div class="w-full p-4 border border-dashed border-slate-200 dark:border-white/10 rounded-alice-lg bg-slate-50/50 dark:bg-slate-900/20">
    <AliceFlex v-bind="demoState">
      <AliceNote variant="info" :show-quotes="false" class="min-w-[80px] min-h-[50px] flex items-center justify-center font-bold">
        Caja 1
      </AliceNote>
      <AliceNote variant="success" :show-quotes="false" class="min-w-[80px] min-h-[70px] flex items-center justify-center font-bold">
        Caja 2
      </AliceNote>
      <AliceNote variant="warning" :show-quotes="false" class="min-w-[80px] min-h-[40px] flex items-center justify-center font-bold">
        Caja 3
      </AliceNote>
    </AliceFlex>
  </div>
</template>
