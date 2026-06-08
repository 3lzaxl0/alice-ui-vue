<script setup lang="ts">
import { useToast } from './useToast'
import { X, CheckCircle, AlertTriangle, Info, AlertCircle } from 'lucide-vue-next'

const { toasts, remove } = useToast()

const icons = {
  success: CheckCircle,
  warning: AlertTriangle,
  error: AlertCircle,
  info: Info,
  date: Info,
  neutral: Info,
}

const colors = {
  success:
    'bg-success-100/60 text-success-950 border-success-300 dark:bg-success-950/50 dark:text-success-200 dark:border-success-800/80',
  warning:
    'bg-warning-100/60 text-warning-950 border-warning-300 dark:bg-warning-950/50 dark:text-warning-200 dark:border-warning-800/80',
  error:
    'bg-error-100/60 text-error-950 border-error-300 dark:bg-error-950/50 dark:text-error-200 dark:border-error-800/80',
  info: 'bg-info-100/60 text-info-950 border-info-300 dark:bg-info-950/50 dark:text-info-200 dark:border-info-800/80',
  date: 'bg-gray-100/60 text-gray-950 border-gray-300 dark:bg-gray-900/50 dark:text-gray-200 dark:border-gray-700/80',
  neutral: 'bg-gray-100/60 text-gray-950 border-gray-300 dark:bg-gray-900/50 dark:text-gray-200 dark:border-gray-700/80',
}

defineOptions({
  name: 'AliceToast',
})
</script>

<template>
  <div
    class="fixed bottom-4 right-4 z-9999 flex flex-col gap-2 w-full max-w-sm pointer-events-none p-4 sm:p-0"
  >
    <transition-group name="alice-toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="pointer-events-auto flex items-start gap-3 p-4 border shadow-lg relative overflow-hidden rounded-alice-md backdrop-blur-md"
        :class="[colors[toast.type] || colors.info]"
      >
        <!-- Icon -->
        <component :is="icons[toast.type] || Info" class="shrink-0 mt-0.5" :size="20" />

        <!-- Content -->
        <div class="flex-1 min-w-0">
          <h4 v-if="toast.title" class="font-semibold text-sm mb-0.5 leading-tight">
            {{ toast.title }}
          </h4>
          <p class="text-sm opacity-90 leading-normal">{{ toast.message }}</p>
        </div>

        <!-- Close -->
        <button
          @click="remove(toast.id)"
          class="shrink-0 -mr-1 -mt-1 p-1 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors opacity-60 hover:opacity-100"
        >
          <X :size="16" />
        </button>
      </div>
    </transition-group>
  </div>
</template>
