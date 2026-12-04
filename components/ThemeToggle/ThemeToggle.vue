<script setup lang="ts">
import { computed, inject } from 'vue'
import { Sun, Moon, Monitor } from 'lucide-vue-next'
import { useTheme, type ThemeMode } from '../../composables/useTheme'
import { cva, type VariantProps } from 'class-variance-authority'
import AliceSegmentedControl from '../SegmentedControl/SegmentedControl.vue'

const themeToggleVariants = cva(
  'group relative flex items-center transition-all duration-300 outline-none select-none cursor-pointer overflow-hidden shrink-0 focus:outline-none focus:ring-0',
  {
    variants: {
      variant: {
        sidebar:
          'w-full gap-3 px-3 py-2.5 rounded-xl text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10',
        button:
          'w-auto gap-2 border border-gray-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-sm text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl',
        minimal:
          'w-auto p-2 bg-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 rounded-full justify-center',
        switch:
          'px-1 rounded-full bg-gray-200 dark:bg-slate-800 border border-gray-300 dark:border-white/10 relative cursor-pointer outline-none focus:outline-none flex items-center justify-start',
        segmented: '', // Handled by AliceSegmentedControl
      },
      size: {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base',
      },
      disabled: {
        true: 'opacity-50 pointer-events-none cursor-not-allowed',
        false: '',
      },
    },
    compoundVariants: [
      {
        variant: 'button',
        size: 'sm',
        class: 'px-3 py-1.5',
      },
      {
        variant: 'button',
        size: 'md',
        class: 'px-4 py-2',
      },
      {
        variant: 'button',
        size: 'lg',
        class: 'px-5 py-2.5',
      },
      {
        variant: 'minimal',
        size: 'sm',
        class: 'p-1.5',
      },
      {
        variant: 'minimal',
        size: 'md',
        class: 'p-2',
      },
      {
        variant: 'minimal',
        size: 'lg',
        class: 'p-2.5',
      },
    ],
    defaultVariants: {
      variant: 'sidebar',
      size: 'md',
      disabled: false,
    },
  },
)

type ThemeToggleProps = VariantProps<typeof themeToggleVariants>

interface Props {
  variant?: ThemeToggleProps['variant']
  size?: ThemeToggleProps['size']
  expanded?: boolean
  iconOnly?: boolean
  allowSystem?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'sidebar',
  size: 'md',
  expanded: undefined,
  iconOnly: false,
  allowSystem: true,
  disabled: false,
})

const { theme, isDark, toggleTheme, setTheme } = useTheme()
const injectedExpanded = inject('alice-sidebar-expanded', { value: false })
const isExpanded = computed(() => props.expanded ?? injectedExpanded.value)

defineOptions({
  name: 'AliceThemeToggle',
})

const currentLabel = computed(() => {
  if (theme.value === 'system' && props.allowSystem) return 'Modo Sistema'
  return isDark.value ? 'Modo Oscuro' : 'Modo Claro'
})

const nextLabel = computed(() => {
  if (props.allowSystem) {
    if (theme.value === 'light') return 'Modo Oscuro'
    if (theme.value === 'dark') return 'Modo Sistema'
    return 'Modo Claro'
  }
  return isDark.value ? 'Modo Claro' : 'Modo Oscuro'
})

const tooltipLabel = computed(() => `${currentLabel.value} (cambiar a ${nextLabel.value})`)

const showLabel = computed(() => !props.iconOnly && props.variant !== 'minimal')

const iconSize = computed(() => {
  if (props.size === 'sm') return 16
  if (props.size === 'lg') return 24
  return 20
})

const handleToggle = () => {
  if (props.disabled) return
  toggleTheme(props.allowSystem)
}

const themeIcon = computed(() => {
  if (theme.value === 'system' && props.allowSystem) return Monitor
  return isDark.value ? Moon : Sun
})

const themeColorClass = computed(() => {
  if (theme.value === 'system' && props.allowSystem) return 'text-blue-500 dark:text-blue-400'
  return isDark.value ? 'text-indigo-500 dark:text-indigo-400' : 'text-amber-500'
})

// Segmented options configuration
const segmentedOptions = computed(() => {
  const opts = [
    { label: props.iconOnly ? undefined : 'Claro', value: 'light', icon: Sun },
  ]
  if (props.allowSystem) {
    opts.push({ label: props.iconOnly ? undefined : 'Sistema', value: 'system', icon: Monitor })
  }
  opts.push({ label: props.iconOnly ? undefined : 'Oscuro', value: 'dark', icon: Moon })
  return opts
})

// Dynamic inline styles for switch track and knob to prevent overflow
const switchTrackStyle = computed(() => {
  if (props.variant !== 'switch') return {}
  const isS = props.size === 'sm'
  const isL = props.size === 'lg'
  let width = 0
  let height = 0
  if (props.allowSystem) {
    width = isS ? 64 : isL ? 92 : 76
  } else {
    width = isS ? 44 : isL ? 72 : 56
  }
  height = isS ? 24 : isL ? 40 : 32
  return {
    width: `${width}px`,
    height: `${height}px`,
  }
})

const knobSizeClass = computed(() => {
  if (props.size === 'sm') return 'w-4 h-4'
  if (props.size === 'lg') return 'w-8 h-8'
  return 'w-6 h-6'
})

const switchKnobStyle = computed(() => {
  if (props.variant !== 'switch') return {}
  const isS = props.size === 'sm'
  const isL = props.size === 'lg'
  const index = props.allowSystem
    ? theme.value === 'light' ? 0 : theme.value === 'system' ? 1 : 2
    : isDark.value ? 1 : 0
  
  let step = 0
  if (props.allowSystem) {
    step = isS ? 20 : isL ? 26 : 22
  } else {
    step = isS ? 20 : isL ? 32 : 24
  }
  return {
    transform: `translateX(${index * step}px)`
  }
})
</script>

<template>
  <AliceSegmentedControl
    v-if="variant === 'segmented'"
    :model-value="theme"
    :options="segmentedOptions"
    :size="size || undefined"
    :disabled="disabled"
    @update:model-value="(val) => setTheme(val as ThemeMode)"
  />

  <button
    v-else-if="variant === 'switch'"
    type="button"
    :class="themeToggleVariants({ variant, size, disabled })"
    :style="switchTrackStyle"
    @click="handleToggle"
    :disabled="disabled"
    :title="tooltipLabel"
    :aria-label="tooltipLabel"
  >
    <div
      class="rounded-full bg-white dark:bg-slate-900 shadow-md flex items-center justify-center transition-transform duration-300 ease-out transform"
      :class="knobSizeClass"
      :style="switchKnobStyle"
    >
      <component
        :is="themeIcon"
        :size="size === 'sm' ? 10 : size === 'lg' ? 16 : 12"
        :class="themeColorClass"
        stroke-width="2.5"
      />
    </div>
  </button>

  <button
    v-else
    type="button"
    :class="themeToggleVariants({ variant, size, disabled })"
    @click="handleToggle"
    :disabled="disabled"
    :title="tooltipLabel"
    :aria-label="tooltipLabel"
  >
    <div
      class="flex items-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      :class="showLabel ? 'gap-2 origin-left' : 'justify-center origin-center'"
    >
      <!-- Icon Container -->
      <div
        class="relative flex items-center justify-center shrink-0"
        :class="[
          size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6',
        ]"
      >
        <transition
          enter-active-class="transform transition duration-300 ease-out"
          enter-from-class="opacity-0 rotate-90 scale-0"
          enter-to-class="opacity-100 rotate-0 scale-100"
          leave-active-class="transform transition duration-300 ease-in absolute"
          leave-from-class="opacity-100 rotate-0 scale-100"
          leave-to-class="opacity-0 -rotate-90 scale-0"
        >
          <Monitor
            v-if="theme === 'system' && allowSystem"
            key="monitor"
            :size="iconSize"
            :class="themeColorClass"
            stroke-width="2"
          />
          <Moon
            v-else-if="isDark"
            key="moon"
            :size="iconSize"
            :class="themeColorClass"
            stroke-width="2"
          />
          <Sun
            v-else
            key="sun"
            :size="iconSize"
            :class="themeColorClass"
            stroke-width="2"
          />
        </transition>
      </div>

      <!-- Label -->
      <span
        v-if="showLabel"
        class="whitespace-nowrap font-medium transition-all duration-300 origin-left"
        :class="[
          isExpanded || variant !== 'sidebar'
            ? 'opacity-100 translate-x-0 w-auto'
            : 'opacity-0 -translate-x-4 w-0 overflow-hidden',
        ]"
      >
        {{ currentLabel }}
      </span>
    </div>

    <!-- Dot Decoration (Sidebar Only) -->
    <div
      v-if="variant === 'sidebar' && showLabel"
      class="ml-auto w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600 transition-colors"
      :class="[
        isExpanded ? 'opacity-100' : 'opacity-0',
        'group-hover:bg-primary-500',
      ]"
    ></div>
  </button>
</template>


