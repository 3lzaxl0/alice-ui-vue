<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { Hash, Check } from 'lucide-vue-next'
import AlicePopover from '../Popover/Popover.vue'
import AliceInput from '../Input/Input.vue'
import { cva, type VariantProps } from 'class-variance-authority'

const colorPickerVariants = cva(
  'group relative flex items-center justify-center border border-gray-200 dark:border-white/10 bg-white dark:bg-slate-900 shadow-sm rounded-xl transition-all duration-300 outline-none select-none cursor-pointer focus:outline-none focus:ring-0',
  {
    variants: {
      size: {
        sm: 'w-8 h-8 p-1',
        md: 'w-10 h-10 p-1.5',
        lg: 'w-12 h-12 p-2',
      },
      disabled: {
        true: 'opacity-50 pointer-events-none cursor-not-allowed',
        false: '',
      }
    },
    defaultVariants: {
      size: 'md',
      disabled: false,
    }
  }
)

type ColorPickerProps = VariantProps<typeof colorPickerVariants>

interface Props {
  modelValue?: string
  disabled?: boolean
  size?: ColorPickerProps['size']
  presets?: string[]
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '#3b82f6',
  disabled: false,
  size: 'md',
  presets: () => [
    '#3b82f6', '#10b981', '#f59e0b', '#e11d48', '#ff8da1', '#8b5cf6', '#475569',
    '#93c5fd', '#4ade80', '#fcd34d', '#fecaca', '#ffd6de', '#ddd6fe', '#cbd5e1'
  ]
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}>()

defineOptions({
  name: 'AliceColorPicker',
})

const localColor = ref(props.modelValue)

watch(() => props.modelValue, (newVal) => {
  localColor.value = newVal
})

const internalHex = ref(localColor.value.replace('#', ''))
watch(localColor, (newV) => {
  internalHex.value = newV.replace('#', '')
})

const handleHexUpdate = (val: string | number) => {
  const cleanHex = String(val).replace('#', '')
  internalHex.value = cleanHex
  if (cleanHex.length === 3 || cleanHex.length === 6) {
    const fullColor = `#${cleanHex}`
    localColor.value = fullColor
    emit('update:modelValue', fullColor)
    emit('change', fullColor)
  }
}

const selectPreset = (color: string) => {
  localColor.value = color
  emit('update:modelValue', color)
  emit('change', color)
}

const colorIndicatorStyle = computed(() => ({
  backgroundColor: localColor.value,
}))
</script>

<template>
  <AlicePopover
    placement="bottom-right"
    teleport
    :close-on-click="false"
    :disabled="disabled"
  >
    <template #trigger>
      <button :class="colorPickerVariants({ size, disabled })" title="Seleccionar Color">
        <!-- Color Dot Indicator -->
        <div
          class="w-full h-full rounded-lg border border-white/20 shadow-sm transition-all duration-300"
          :style="colorIndicatorStyle"
        >
        </div>
      </button>
    </template>

    <div class="p-4 flex flex-col gap-4 w-60 relative select-none z-10">
      <!-- Color Grid Presets -->
      <div class="grid grid-cols-7 gap-1.5">
        <button
          v-for="color in presets"
          :key="color"
          @click="selectPreset(color)"
          class="relative w-6 h-6 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 group/color"
          :style="{ backgroundColor: color }"
        >
          <span
            v-if="localColor.toLowerCase() === color.toLowerCase()"
            class="absolute inset-0 m-auto flex items-center justify-center"
          >
            <Check class="text-white" :size="12" />
          </span>
          <div class="absolute -inset-1 rounded-full border border-primary-500/0 group-hover/color:border-primary-500/30 transition-colors"></div>
        </button>
      </div>

      <!-- Hex Input & Preview -->
      <div class="relative z-10 flex flex-col gap-2 pt-2 border-t border-gray-100 dark:border-white/5">
        <AliceInput
          id="color-hex-input"
          v-model="internalHex"
          @update:modelValue="handleHexUpdate"
          placeholder="000000"
          :icon="Hash"
          size="sm"
        />
      </div>
    </div>
  </AlicePopover>
</template>
