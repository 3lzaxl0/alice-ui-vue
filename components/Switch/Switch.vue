<script setup lang="ts">
import { computed, type Component } from 'vue'
import { trackVariants, knobVariants } from './Switch.variants'

interface Props {
  modelValue?: boolean
  disabled?: boolean
  id?: string
  name?: string
  label?: string
  variant?: 'primary' | 'status'
  size?: 'sm' | 'md' | 'lg'
  icon?: Component
  checkedIcon?: Component
  uncheckedIcon?: Component
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  disabled: false,
  variant: 'primary',
  size: 'sm',
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'change', value: boolean): void
}>()

defineOptions({
  name: 'AliceSwitch',
})

const isChecked = computed(() => props.modelValue)

function toggle() {
  if (props.disabled) return
  const newValue = !props.modelValue
  emit('update:modelValue', newValue)
  emit('change', newValue)
}

// Active/Inactive Track Color Classes
const colorClass = computed(() => {
  if (props.variant === 'status') {
    return isChecked.value
      ? 'bg-success-500 border-success-500 dark:bg-success-600 dark:border-success-600'
      : 'bg-error-500 border-error-500 dark:bg-error-600 dark:border-error-600 group-hover:bg-error-600 dark:group-hover:bg-error-700'
  }
  
  // default / primary
  return isChecked.value
    ? 'bg-primary-600 border-primary-600 dark:bg-primary-500 dark:border-primary-500'
    : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-white/10 group-hover:border-slate-400 dark:group-hover:border-white/20'
})

// Translation for knob on checked state depending on size
const translateClass = computed(() => {
  if (!isChecked.value) return 'translate-x-0'
  
  const translates = {
    sm: 'translate-x-5',
    md: 'translate-x-6',
    lg: 'translate-x-8',
  }
  return translates[props.size]
})

const currentIcon = computed(() => {
  if (isChecked.value && props.checkedIcon) return props.checkedIcon
  if (!isChecked.value && props.uncheckedIcon) return props.uncheckedIcon
  return props.icon
})

const iconColorClass = computed(() => {
  if (props.disabled) return 'text-slate-400 dark:text-slate-600'
  if (props.variant === 'status') {
    return isChecked.value ? 'text-success-600 dark:text-success-500' : 'text-error-600 dark:text-error-500'
  }
  return isChecked.value ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400 dark:text-slate-500'
})
</script>

<template>
  <div 
    class="relative inline-flex items-center gap-2.5 cursor-pointer select-none group" 
    @click.stop="toggle"
  >
    <div class="relative flex items-center">
      <input
        :id="id"
        :name="name || id"
        type="checkbox"
        class="sr-only peer"
        :checked="isChecked"
        :disabled="disabled"
        @change.stop
      />

      <!-- Track -->
      <div
        :class="[
          trackVariants({ variant, size, disabled }),
          colorClass
        ]"
      >
        <!-- Knob -->
        <div
          :class="[
            knobVariants({ size }),
            translateClass
          ]"
        >
          <component
            v-if="currentIcon"
            :is="currentIcon"
            :size="size === 'sm' ? 10 : size === 'lg' ? 16 : 12"
            :class="iconColorClass"
            stroke-width="2.5"
          />
        </div>
      </div>

      <!-- Focus Ring -->
      <div
        class="absolute -inset-1 rounded-full ring-4 ring-primary-500/10 opacity-0 peer-focus-visible:opacity-100 transition-opacity pointer-events-none"
      ></div>
    </div>

    <!-- Label -->
    <label
      v-if="label || $slots.default"
      :for="id"
      class="text-sm font-medium transition-colors select-none"
      :class="[
        disabled 
          ? 'text-slate-400 cursor-not-allowed' 
          : 'text-slate-700 dark:text-slate-200 cursor-pointer group-hover:text-primary-600 dark:group-hover:text-primary-400'
      ]"
      @click.prevent
    >
      <slot>{{ label }}</slot>
    </label>
  </div>
</template>

