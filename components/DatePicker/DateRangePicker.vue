<script setup lang="ts">
import { useDateRangePicker } from './useDateRangePicker'
import { Calendar as CalendarIcon, X } from 'lucide-vue-next'
import AliceLabel from '../Label/Label.vue'
import AliceCalendarRange from '../Calendar/CalendarRange.vue'
import AliceButton from '../Button/Button.vue'
import AlicePopover from '../Popover/Popover.vue'

defineOptions({
  name: 'AliceDateRangePicker',
})

interface Props {
  id?: string
  modelValue: [string, string] | null
  label?: string
  placeholder?: string
  disabled?: boolean
  error?: boolean
  displayFormat?: string
  required?: boolean
  placement?: 'bottom-left' | 'bottom-right' | 'bottom-center' | 'top-left' | 'top-right' | 'top-center'
  mobileFullscreen?: boolean
  maxDate?: string | null
  minDate?: string | null
}

const props = withDefaults(defineProps<Props>(), {
  displayFormat: 'DD/MM/YYYY',
  placeholder: 'DD/MM/YYYY - DD/MM/YYYY',
  required: false,
  placement: 'bottom-left',
  mobileFullscreen: true,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: [string, string] | null): void
}>()

const {
  isOpen,
  containerRef,
  displayText,
  selectRange,
  clearRange,
  toggleCalendar,
  handleClickOutside,
} = useDateRangePicker(props, emit)

import { onMounted, onUnmounted } from 'vue'
import { useFilterValidation } from '../FilterPanel/useFilterValidation'

useFilterValidation(props)

onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))
</script>

<template>
  <div class="flex flex-col gap-0 w-full relative group" ref="containerRef">
    <AliceLabel v-if="label" :for="id" :disabled="disabled" :error="error">
      {{ label }}
    </AliceLabel>

    <AlicePopover
      v-model="isOpen"
      :placement="placement"
      :mobile-fullscreen="mobileFullscreen"
      :close-on-click="false"
      trigger-class="w-full"
    >
      <template #trigger>
        <div
          class="h-alice-input-height px-3 bg-white dark:bg-white/5 border flex items-center gap-2 transition-all duration-300 rounded-alice-md relative w-full group/input"
          :class="[
            isOpen
              ? 'border-primary-500 ring-2 ring-primary-500/20'
              : 'border-gray-200 dark:border-slate-700 hover:border-primary-500/50',
            disabled ? 'opacity-50 cursor-not-allowed bg-gray-50 dark:bg-slate-900 pointer-events-none' : 'cursor-pointer',
            error ? 'border-error-500 focus-within:border-error-500 focus-within:ring-error-500/20' : '',
          ]"
        >
          <!-- ReadOnly Text Display -->
          <div
            class="flex-1 text-sm font-mono truncate"
            :class="[
              !displayText ? 'text-gray-400 dark:text-gray-500' : 'text-gray-900 dark:text-white',
            ]"
          >
            {{ displayText || placeholder }}
          </div>

          <!-- Actions Area -->
          <div class="flex items-center gap-1">
            <!-- Clear Action -->
            <AliceButton
              v-if="modelValue && !disabled"
              variant="primary" design="ghost-subtle"
              size="icon-sm"
              :icon-size="14"
              @click.stop="clearRange"
              class="hover:text-error-500 hover:bg-error-50 dark:hover:bg-error-900/20 text-gray-400"
              tabindex="-1"
              :icon="X"
            />

            <!-- Divider -->
            <div v-if="!disabled" class="w-px h-4 bg-gray-100 dark:bg-slate-700 mx-0.5"></div>

            <!-- Calendar Button -->
            <AliceButton
              variant="primary" design="ghost-subtle"
              size="icon-sm"
              :icon-size="16"
              @click.stop="toggleCalendar"
              class="text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20"
              :class="{
                'text-primary-500 bg-primary-50 dark:bg-primary-900/20': isOpen,
                'cursor-not-allowed opacity-50': disabled,
              }"
              :disabled="disabled"
              tabindex="-1"
              title="Abrir calendario"
              :icon="CalendarIcon"
            />
          </div>
        </div>
      </template>

      <template #default>
        <AliceCalendarRange
          :model-value="modelValue"
          :max-date="maxDate"
          :min-date="minDate"
          @update:model-value="selectRange"
        />
      </template>
    </AlicePopover>
  </div>
</template>
