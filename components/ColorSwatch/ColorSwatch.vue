<script setup lang="ts">
import { computed } from 'vue'
import { Check } from 'lucide-vue-next'
import { colorSwatchVariants } from './ColorSwatch.variants'

defineOptions({ name: 'AliceColorSwatch' })

interface Props {
  /** Nombre del color a mostrar */
  name: string
  /** Código hexadecimal del color (ej: "#1E3A8A") */
  hex: string
  /** Modo visual: 'pill' (chip con texto) o 'circle' (swatch circular compacto) */
  mode?: 'pill' | 'circle'
  /** Si debe mostrar la etiqueta de texto en modo pill */
  showLabel?: boolean
  /** Estado seleccionado */
  active?: boolean
  /** Estado deshabilitado */
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'pill',
  showLabel: true,
  active: false,
  disabled: false,
})

const emit = defineEmits<{
  (e: 'click', name: string): void
}>()

const computedClass = computed(() =>
  colorSwatchVariants({
    mode: props.mode,
    active: props.active,
    disabled: props.disabled,
  })
)

const isLightColor = computed(() =>
  ['blanco', 'white', 'beige', 'crema', '#ffffff', '#fff'].includes(props.name.toLowerCase())
)

const handleClick = () => {
  if (!props.disabled) {
    emit('click', props.name)
  }
}
</script>

<template>
  <button
    type="button"
    :class="computedClass"
    :disabled="disabled"
    :style="mode === 'circle' ? { backgroundColor: hex } : undefined"
    :title="name"
    @click="handleClick"
  >
    <template v-if="mode === 'pill'">
      <span
        class="w-3 h-3 rounded-full border border-black/20 shrink-0 shadow-xs"
        :style="{ backgroundColor: hex }"
      ></span>
      <span v-if="showLabel">{{ name }}</span>
    </template>

    <template v-else-if="mode === 'circle'">
      <Check
        v-if="active"
        :size="12"
        :class="isLightColor ? 'text-slate-900' : 'text-white'"
      />
    </template>
  </button>
</template>
