<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceContainer, AliceFlex, AliceNote } from '@shared/alice-ui'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceContainer padding="sm" border-style="dashed">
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
  </AliceContainer>
</template>
