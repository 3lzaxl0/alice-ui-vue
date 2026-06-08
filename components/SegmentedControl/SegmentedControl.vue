<script setup lang="ts">
import { type Component } from 'vue'
import { containerVariants, buttonVariants } from './SegmentedControl.variants'

interface Option {
  label?: string
  value: string | number
  icon?: Component
}

defineOptions({
  name: 'AliceSegmentedControl'
})

const props = withDefaults(defineProps<{
  modelValue: string | number
  options: Option[]
  disabled?: boolean
  expanded?: boolean
  size?: 'sm' | 'md' | 'lg'
}>(), {
  disabled: false,
  expanded: false,
  size: 'md'
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', value: string | number): void
}>()

const select = (value: string | number) => {
  if (props.disabled) return
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <div :class="containerVariants({ expanded, disabled })">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      @click="select(option.value)"
      :class="buttonVariants({ active: modelValue === option.value, size, expanded, disabled })"
      :disabled="disabled"
    >
      <component 
        :is="option.icon" 
        v-if="option.icon" 
      />
      <span v-if="option.label">{{ option.label }}</span>
    </button>
  </div>
</template>

