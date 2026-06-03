<script setup lang="ts">
import { computed } from 'vue'
import { flexVariants } from './Flex.variants'

defineOptions({ name: 'AliceFlex' })

interface Props {
  direction?: 'row' | 'col' | 'row-reverse' | 'col-reverse'
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly'
  align?: 'start' | 'center' | 'end' | 'stretch' | 'baseline'
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  wrap?: boolean
  inline?: boolean
  expanded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'row',
  justify: 'start',
  align: 'stretch',
  gap: 'none',
  wrap: false,
  inline: false,
  expanded: false,
})

const classes = computed(() => {
  return flexVariants({
    direction: props.direction,
    justify: props.justify,
    align: props.align,
    gap: props.gap,
    wrap: props.wrap,
    inline: props.inline,
    expanded: props.expanded,
  })
})
</script>

<template>
  <div :class="classes">
    <slot />
  </div>
</template>

