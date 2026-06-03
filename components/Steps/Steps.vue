<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { bubbleVariants, connectorVariants, labelVariants } from './Steps.variants'

export interface StepItem {
  label: string
  description?: string
}

interface Props {
  steps: StepItem[]
  modelValue: number // current step index (0-based)
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
})

defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()

defineOptions({ name: 'AliceSteps' })

function stepState(index: number): 'pending' | 'active' | 'done' {
  if (index < props.modelValue) return 'done'
  if (index === props.modelValue) return 'active'
  return 'pending'
}
</script>

<template>
  <div class="flex items-start w-full">
    <template v-for="(step, index) in steps" :key="index">
      <!-- Step Item -->
      <div class="flex flex-col items-center flex-1 relative">
        <!-- Bubble + Connector line row -->
        <div class="flex items-center w-full">
          <!-- Left connector line -->
          <div
            v-if="index > 0"
            :class="connectorVariants({ variant: props.variant, state: stepState(index) === 'pending' ? 'pending' : 'active' })"
          />
          <!-- Bubble -->
          <div
            :class="bubbleVariants({ variant: props.variant, state: stepState(index) })"
          >
            <Check v-if="stepState(index) === 'done'" :size="14" stroke-width="3" />
            <span v-else>{{ index + 1 }}</span>
          </div>
          <!-- Right connector line -->
          <div
            v-if="index < steps.length - 1"
            :class="connectorVariants({ variant: props.variant, state: stepState(index) === 'done' ? 'active' : 'pending' })"
          />
        </div>

        <!-- Labels -->
        <div class="mt-2 text-center px-1">
          <p
            :class="labelVariants({ variant: props.variant, state: stepState(index) })"
          >
            {{ step.label }}
          </p>
          <p
            v-if="step.description"
            class="text-xs text-slate-400 dark:text-slate-600 mt-0.5 leading-tight"
          >
            {{ step.description }}
          </p>
        </div>
      </div>
    </template>
  </div>
</template>

