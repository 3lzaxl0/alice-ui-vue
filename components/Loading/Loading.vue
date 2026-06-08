<script setup lang="ts">
import { computed } from 'vue'
import { RefreshCw } from 'lucide-vue-next'
import AliceProgress from '../Progress/Progress.vue'

defineOptions({ name: 'AliceLoading' })

const props = withDefaults(
  defineProps<{
    active?: boolean
    type?: 'spinner' | 'skeleton' | 'master'
    text?: string
    description?: string
    progress?: number
    blur?: boolean
    transparent?: boolean
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'white'
    fixed?: boolean
  }>(),
  {
    active: false,
    type: 'spinner',
    text: 'Cargando...',
    description: '',
    progress: 0,
    blur: true,
    transparent: false,
    variant: 'primary',
    fixed: false,
  },
)

const variantClass = computed(() => {
  const map: Record<string, string> = {
    primary: 'text-primary-500',
    secondary: 'text-slate-500',
    success: 'text-success-500',
    warning: 'text-warning-500',
    error: 'text-error-500',
    info: 'text-info-500',
    white: 'text-white',
  }
  return map[props.variant] || 'text-primary-500'
})

const bgClass = computed(() => {
  if (props.transparent) return 'bg-transparent'
  return 'bg-white/70 dark:bg-slate-950/75'
})

// ── Glow Color Mapping based on active variant ───────────────────────────────
const glowColors = computed(() => {
  const maps: Record<string, { glow1: string; glow2: string; glowCenter: string }> = {
    primary: { glow1: 'bg-primary-500/10', glow2: 'bg-indigo-500/10', glowCenter: 'bg-primary-500/20' },
    secondary: { glow1: 'bg-slate-400/10', glow2: 'bg-slate-500/10', glowCenter: 'bg-slate-500/15' },
    success: { glow1: 'bg-success-500/10', glow2: 'bg-emerald-500/10', glowCenter: 'bg-success-500/20' },
    warning: { glow1: 'bg-warning-500/10', glow2: 'bg-amber-500/10', glowCenter: 'bg-warning-500/20' },
    error: { glow1: 'bg-error-500/10', glow2: 'bg-rose-500/10', glowCenter: 'bg-error-500/20' },
    info: { glow1: 'bg-info-500/10', glow2: 'bg-cyan-500/10', glowCenter: 'bg-info-500/20' },
    white: { glow1: 'bg-white/10', glow2: 'bg-slate-100/10', glowCenter: 'bg-white/15' },
  }
  return maps[props.variant] || maps.primary
})

const progressVariant = computed(() => {
  const allowed = ['primary', 'success', 'warning', 'error', 'info']
  if (allowed.includes(props.variant)) {
    return props.variant as 'primary' | 'success' | 'warning' | 'error' | 'info'
  }
  return 'primary'
})
</script>

<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="active"
      class="z-50 flex flex-col items-center justify-center pointer-events-auto overflow-hidden"
      :class="[
        fixed ? 'fixed inset-0 z-100' : 'absolute inset-0',
        bgClass,
        blur ? 'backdrop-blur-sm' : ''
      ]"
    >
      <!-- Premium Backdrop Glows (Always visible in background for all loading types) -->
      <div 
        class="absolute top-0 left-1/4 w-80 h-80 rounded-full blur-[100px] animate-pulse pointer-events-none"
        :class="glowColors.glow1"
      ></div>
      <div 
        class="absolute bottom-0 right-1/4 w-80 h-80 rounded-full blur-[100px] animate-pulse pointer-events-none"
        :class="glowColors.glow2"
      ></div>

      <!-- ── Spinner View ──────────────────────────────────────── -->
      <template v-if="type === 'spinner'">
        <div class="relative flex flex-col items-center z-10">
          <div class="relative mb-3.5">
            <div class="absolute inset-0 blur-xl opacity-30 animate-pulse" :class="glowColors.glowCenter"></div>
            <RefreshCw class="animate-spin relative" :class="variantClass" :size="36" />
          </div>
          <span
            v-if="text"
            class="text-sm font-bold tracking-wide text-slate-800 dark:text-slate-100 drop-shadow-xs"
          >
            {{ text }}
          </span>
        </div>
      </template>

      <!-- ── Skeleton View ─────────────────────────────────────── -->
      <template v-else-if="type === 'skeleton'">
        <div class="w-full h-full p-6 flex flex-col gap-4 animate-pulse relative z-10 select-none">
          <div class="h-8 bg-slate-200 dark:bg-slate-800 rounded-lg w-1/3"></div>
          <div class="h-32 bg-slate-100/80 dark:bg-slate-900/60 rounded-xl w-full border border-slate-200/20 dark:border-white/5"></div>
          <div class="space-y-3">
            <div class="h-4 bg-slate-100/80 dark:bg-slate-900/60 rounded w-full"></div>
            <div class="h-4 bg-slate-100/80 dark:bg-slate-900/60 rounded w-5/6"></div>
            <div class="h-4 bg-slate-100/80 dark:bg-slate-900/60 rounded w-4/6"></div>
          </div>
          <div class="mt-auto flex justify-end gap-3">
            <div class="h-10 bg-slate-200 dark:bg-slate-800 rounded-lg w-24"></div>
            <div class="h-10 bg-slate-200 dark:bg-slate-800 rounded-lg w-32"></div>
          </div>
        </div>
      </template>

      <!-- ── Master View ───────────────────────────────────────── -->
      <template v-else-if="type === 'master'">
        <!-- Content wrapper -->
        <div class="relative w-full max-w-md flex flex-col items-center gap-8 p-6 z-10">
          <!-- Animated Spinner Container -->
          <div class="relative">
            <div class="absolute inset-0 blur-xl opacity-30 animate-pulse" :class="glowColors.glowCenter"></div>
            <RefreshCw class="animate-spin relative" :class="variantClass" :size="48" />
          </div>

          <!-- Text & Progress -->
          <div class="w-full text-center space-y-4">
            <div class="space-y-1.5">
              <h2 class="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {{ text }}
              </h2>
              <p v-if="description" class="text-xs font-semibold text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                {{ description }}
              </p>
            </div>

            <div class="pt-2">
              <AliceProgress 
                :value="progress" 
                :show-percentage="true" 
                size="md" 
                :variant="progressVariant"
                class="shadow-xl"
              />
            </div>
          </div>
        </div>
      </template>
    </div>
  </Transition>
</template>

<style scoped>
.pointer-events-auto {
  pointer-events: auto;
}
/* Ensure parent is relative when absolute loading is active */
:parentElement {
  position: relative !important;
}
</style>
