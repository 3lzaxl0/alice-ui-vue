<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'AliceGridItem' })

interface Props {
  span?: number | string
  smSpan?: number | string
  mdSpan?: number | string
  lgSpan?: number | string
  xlSpan?: number | string
  start?: number | string
}

const props = withDefaults(defineProps<Props>(), {
  span: 1,
})

const spanMap: Record<string | number, string> = {
  1: 'col-span-1', 2: 'col-span-2', 3: 'col-span-3', 4: 'col-span-4',
  5: 'col-span-5', 6: 'col-span-6', 7: 'col-span-7', 8: 'col-span-8',
  9: 'col-span-9', 10: 'col-span-10', 11: 'col-span-11', 12: 'col-span-12',
  full: 'col-span-full'
}
const smSpanMap: Record<string | number, string> = {
  1: 'sm:col-span-1', 2: 'sm:col-span-2', 3: 'sm:col-span-3', 4: 'sm:col-span-4',
  5: 'sm:col-span-5', 6: 'sm:col-span-6', 7: 'sm:col-span-7', 8: 'sm:col-span-8',
  9: 'sm:col-span-9', 10: 'sm:col-span-10', 11: 'sm:col-span-11', 12: 'sm:col-span-12',
  full: 'sm:col-span-full'
}
const mdSpanMap: Record<string | number, string> = {
  1: 'md:col-span-1', 2: 'md:col-span-2', 3: 'md:col-span-3', 4: 'md:col-span-4',
  5: 'md:col-span-5', 6: 'md:col-span-6', 7: 'md:col-span-7', 8: 'md:col-span-8',
  9: 'md:col-span-9', 10: 'md:col-span-10', 11: 'md:col-span-11', 12: 'md:col-span-12',
  full: 'md:col-span-full'
}
const lgSpanMap: Record<string | number, string> = {
  1: 'lg:col-span-1', 2: 'lg:col-span-2', 3: 'lg:col-span-3', 4: 'lg:col-span-4',
  5: 'lg:col-span-5', 6: 'lg:col-span-6', 7: 'lg:col-span-7', 8: 'lg:col-span-8',
  9: 'lg:col-span-9', 10: 'lg:col-span-10', 11: 'lg:col-span-11', 12: 'lg:col-span-12',
  full: 'lg:col-span-full'
}
const xlSpanMap: Record<string | number, string> = {
  1: 'xl:col-span-1', 2: 'xl:col-span-2', 3: 'xl:col-span-3', 4: 'xl:col-span-4',
  5: 'xl:col-span-5', 6: 'xl:col-span-6', 7: 'xl:col-span-7', 8: 'xl:col-span-8',
  9: 'xl:col-span-9', 10: 'xl:col-span-10', 11: 'xl:col-span-11', 12: 'xl:col-span-12',
  full: 'xl:col-span-full'
}
const startMap: Record<string | number, string> = {
  1: 'col-start-1', 2: 'col-start-2', 3: 'col-start-3', 4: 'col-start-4',
  5: 'col-start-5', 6: 'col-start-6', 7: 'col-start-7', 8: 'col-start-8',
  9: 'col-start-9', 10: 'col-start-10', 11: 'col-start-11', 12: 'col-start-12'
}

const classes = computed(() => {
  const classes = [spanMap[props.span] || 'col-span-1']

  if (props.smSpan && smSpanMap[props.smSpan]) classes.push(smSpanMap[props.smSpan])
  if (props.mdSpan && mdSpanMap[props.mdSpan]) classes.push(mdSpanMap[props.mdSpan])
  if (props.lgSpan && lgSpanMap[props.lgSpan]) classes.push(lgSpanMap[props.lgSpan])
  if (props.xlSpan && xlSpanMap[props.xlSpan]) classes.push(xlSpanMap[props.xlSpan])

  if (props.start && startMap[props.start]) classes.push(startMap[props.start])

  return classes.join(' ')
})
</script>

<template>
  <div :class="classes">
    <slot />
  </div>
</template>
