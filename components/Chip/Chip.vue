<script setup lang="ts">
import { computed } from 'vue'
import { chipVariants } from './Chip.variants'

defineOptions({ name: 'AliceChip' })

interface Props {
  /** Etiqueta o texto a mostrar en el chip */
  label?: string
  /** Estado seleccionado */
  active?: boolean
  /** Tamaño del chip */
  size?: 'sm' | 'md' | 'lg'
  /** Estado deshabilitado */
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  label: '',
  active: false,
  size: 'md',
  disabled: false,
})

const emit = defineEmits<{
  (e: 'click'): void
}>()

const computedClass = computed(() =>
  chipVariants({
    active: props.active,
    size: props.size,
    disabled: props.disabled,
  })
)

const handleClick = () => {
  if (!props.disabled) {
    emit('click')
  }
}
</script>

<template>
  <button
    type="button"
    :class="computedClass"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot>{{ label }}</slot>
  </button>
</template>
