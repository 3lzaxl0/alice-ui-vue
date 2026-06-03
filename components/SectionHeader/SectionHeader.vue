<script setup lang="ts">
import { type Component } from 'vue'
import AliceText from '../Text/Text.vue'

import { iconContainerVariants } from './SectionHeader.variants'

defineOptions({ name: 'AliceSectionHeader' })

interface Props {
  title?: string
  icon?: Component
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'default'
}

const props = withDefaults(defineProps<Props>(), {
  title: '',
  variant: 'primary'
})
</script>

<template>
  <AliceText variant="title" class="flex items-center gap-3 font-bold text-slate-800 dark:text-slate-100 mb-2">
    <div 
      v-if="icon"
      :class="iconContainerVariants({ variant: props.variant })"
    >
      <component :is="icon" :size="18" />
    </div>
    {{ title }}
  </AliceText>
</template>
