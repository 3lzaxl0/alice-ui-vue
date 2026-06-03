<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { AliceWelcomeItem, AliceFlex } from '@shared/alice-ui'
import { FolderGit2 } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()
</script>

<template>
  <AliceFlex :expanded="true" justify="center" class="w-full">
    <AliceWelcomeItem
      v-bind="demoState"
      :icon="FolderGit2"
      class="max-w-xs w-full"
    />
  </AliceFlex>
</template>
