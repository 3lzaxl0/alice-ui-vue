<script setup lang="ts">
import { ref, computed } from 'vue'
import { sliderTrackVariants } from './Slider.variants'

interface Props {
  modelValue?: number
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  id?: string
  name?: string
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'neutral'
  size?: 'sm' | 'md' | 'lg'
  showTooltip?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  variant: 'primary',
  size: 'md',
  showTooltip: true
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: number): void
  (e: 'change', value: number): void
}>()

defineOptions({
  name: 'AliceSlider'
})

const isHovered = ref(false)
const isFocused = ref(false)
const isDragging = ref(false)

const showValueTooltip = computed(() => {
  return props.showTooltip && !props.disabled && (isHovered.value || isFocused.value || isDragging.value)
})

const percentage = computed(() => {
  const range = props.max - props.min
  if (range <= 0) return 0
  return Math.min(100, Math.max(0, ((props.modelValue - props.min) / range) * 100))
})

const fillStyle = computed(() => ({
  width: `${percentage.value}%`
}))

function onInput(e: Event) {
  const target = e.target as HTMLInputElement
  const val = Number(target.value)
  emit('update:modelValue', val)
}

function onChange(e: Event) {
  const target = e.target as HTMLInputElement
  const val = Number(target.value)
  emit('change', val)
}

// ── Glow and Theme mapping ───────────────────────────────────────────────────
const fillColors = {
  primary: 'bg-primary-600 dark:bg-primary-500 shadow-[0_0_8px_rgba(99,102,241,0.4)]',
  success: 'bg-success-600 dark:bg-success-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]',
  warning: 'bg-warning-600 dark:bg-warning-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]',
  error: 'bg-error-600 dark:bg-error-500 shadow-[0_0_8px_rgba(239,68,68,0.4)]',
  info: 'bg-info-600 dark:bg-info-500 shadow-[0_0_8px_rgba(59,130,246,0.4)]',
  neutral: 'bg-slate-500 dark:bg-slate-400 shadow-[0_0_8px_rgba(148,163,184,0.4)]'
}

const thumbOuterColors = {
  primary: 'border-primary-500/30 group-hover:bg-primary-500/10 peer-focus:ring-primary-500/20 peer-active:scale-110',
  success: 'border-success-500/30 group-hover:bg-success-500/10 peer-focus:ring-success-500/20 peer-active:scale-110',
  warning: 'border-warning-500/30 group-hover:bg-warning-500/10 peer-focus:ring-warning-500/20 peer-active:scale-110',
  error: 'border-error-500/30 group-hover:bg-error-500/10 peer-focus:ring-error-500/20 peer-active:scale-110',
  info: 'border-info-500/30 group-hover:bg-info-500/10 peer-focus:ring-info-500/20 peer-active:scale-110',
  neutral: 'border-slate-500/30 group-hover:bg-slate-500/10 peer-focus:ring-slate-500/20 peer-active:scale-110'
}

const thumbInnerColors = {
  primary: 'bg-primary-600 dark:bg-primary-500',
  success: 'bg-success-600 dark:bg-success-500',
  warning: 'bg-warning-600 dark:bg-warning-500',
  error: 'bg-error-600 dark:bg-error-500',
  info: 'bg-info-600 dark:bg-info-500',
  neutral: 'bg-slate-500 dark:bg-slate-400'
}
</script>

<template>
  <div 
    class="relative w-full flex items-center select-none py-2 group"
    :class="[disabled ? 'opacity-50 cursor-not-allowed' : '']"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <div class="relative w-full flex items-center">
      <!-- Background Track -->
      <div 
        :class="[
          sliderTrackVariants({ size, disabled }),
          'bg-slate-200/60 dark:bg-white/10 w-full overflow-hidden backdrop-blur-xs'
        ]"
      >
        <!-- Active Progress Bar Fill -->
        <div 
          class="h-full rounded-full transition-all duration-75"
          :class="fillColors[variant]"
          :style="fillStyle"
        ></div>
      </div>

      <!-- Real range input (fully overlayed) -->
      <input
        :id="id"
        :name="name"
        type="range"
        :min="min"
        :max="max"
        :step="step"
        :value="modelValue"
        :disabled="disabled"
        @input="onInput"
        @change="onChange"
        @focus="isFocused = true"
        @blur="isFocused = false"
        @mousedown="isDragging = true"
        @mouseup="isDragging = false"
        @touchstart="isDragging = true"
        @touchend="isDragging = false"
        class="peer absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed z-10"
      />

      <!-- Visual Custom Slider Thumb (Double concentric design with outer glow ring) -->
      <div 
        class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none rounded-full flex items-center justify-center transition-all duration-150 border bg-white dark:bg-slate-900 ring-4 ring-transparent"
        :class="[
          size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5',
          thumbOuterColors[variant]
        ]"
        :style="{ left: `${percentage}%` }"
      >
        <!-- Center core badge -->
        <div 
          class="rounded-full shadow-inner"
          :class="[
            size === 'sm' ? 'w-2 h-2' : size === 'lg' ? 'w-3 h-3' : 'w-2.5 h-2.5',
            thumbInnerColors[variant]
          ]"
        ></div>
      </div>

      <!-- Floating Value Tooltip -->
      <Transition name="tooltip-fade">
        <div 
          v-if="showValueTooltip"
          class="absolute bottom-full mb-2.5 -translate-x-1/2 px-2 py-1 rounded bg-slate-900/90 dark:bg-slate-950/95 text-white text-[10px] font-bold font-mono border border-white/10 shadow-lg pointer-events-none z-20"
          :style="{ left: `${percentage}%` }"
        >
          {{ modelValue }}
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped>
/* Tooltip transitions */
.tooltip-fade-enter-active,
.tooltip-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.tooltip-fade-enter-from,
.tooltip-fade-leave-to {
  opacity: 0;
  transform: translate(-50%, 4px);
}
</style>
