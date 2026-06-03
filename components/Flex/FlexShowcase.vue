<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceFlex, AliceNote } from '@shared/alice-ui'

defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()
</script>

<template>
  <AliceFlex v-bind="stateProps">
    <AliceNote variant="info" :show-quotes="false" class="min-w-[70px] text-center font-bold">
      Caja A
    </AliceNote>
    <AliceNote variant="success" :show-quotes="false" class="min-w-[70px] text-center font-bold">
      Caja B
    </AliceNote>
    <AliceNote variant="warning" :show-quotes="false" class="min-w-[70px] text-center font-bold">
      Caja C
    </AliceNote>
  </AliceFlex>
</template>
