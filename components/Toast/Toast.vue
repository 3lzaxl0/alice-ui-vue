<script setup lang="ts">
import { useToast } from './useToast'
import {
  toastAccentVariants,
  toastCardVariants,
  toastIconVariants,
  toastProgressVariants,
} from './Toast.variants'
import { X, CheckCircle2, AlertTriangle, Info, OctagonAlert, Calendar } from 'lucide-vue-next'

const { toasts, remove, pause, resume } = useToast()

const icons = {
  success: CheckCircle2,
  warning: AlertTriangle,
  error: OctagonAlert,
  info: Info,
  date: Calendar,
  neutral: Info,
}

defineOptions({
  name: 'AliceToast',
})
</script>

<template>
  <div
    class="fixed bottom-4 right-4 z-9999 flex flex-col gap-3 w-full max-w-sm pointer-events-none p-4 sm:p-0"
    aria-live="polite"
  >
    <transition-group name="alice-toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        role="alert"
        :class="toastCardVariants({ type: toast.type })"
        @mouseenter="pause(toast.id)"
        @mouseleave="resume(toast.id)"
      >
        <!-- Solid Semantic Left Accent Bar -->
        <div :class="toastAccentVariants({ type: toast.type })" />

        <!-- High-Contrast Semantic Icon Pill -->
        <div :class="toastIconVariants({ type: toast.type })">
          <component :is="icons[toast.type] || Info" :size="18" :stroke-width="2.25" />
        </div>

        <!-- Crisp Content -->
        <div class="flex-1 min-w-0 pt-0.5">
          <h4
            v-if="toast.title"
            class="font-bold text-sm text-slate-900 dark:text-white mb-0.5 leading-snug"
          >
            {{ toast.title }}
          </h4>
          <p class="text-sm text-slate-700 dark:text-slate-200 leading-relaxed wrap-break-word">
            {{ toast.message }}
          </p>
        </div>

        <!-- Close Button -->
        <button
          type="button"
          aria-label="Cerrar notificación"
          class="shrink-0 -mr-1 -mt-1 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          @click="remove(toast.id)"
        >
          <X :size="16" />
        </button>

        <!-- Auto-dismiss Countdown Bar -->
        <div
          v-if="toast.duration && toast.duration > 0"
          class="absolute bottom-0 left-1.5 right-0 h-1 bg-slate-100 dark:bg-slate-800 overflow-hidden"
        >
          <div
            :class="toastProgressVariants({ type: toast.type })"
            class="alice-toast-progress"
            :style="{
              animationDuration: `${toast.duration}ms`,
              animationPlayState: toast.paused ? 'paused' : 'running',
            }"
          />
        </div>
      </div>
    </transition-group>
  </div>
</template>

<style scoped>
@keyframes alice-toast-shrink {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}

.alice-toast-progress {
  animation-name: alice-toast-shrink;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}
</style>
