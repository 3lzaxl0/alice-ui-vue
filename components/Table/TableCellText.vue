<script setup lang="ts">
import { ref, computed, inject, onMounted, onBeforeUnmount, watch } from 'vue'
import { Eye } from 'lucide-vue-next'
import AliceButton from '../Button/Button.vue'
import { TABLE_LAYOUT_VERSION_KEY } from './tableInjection'

defineOptions({ name: 'TableCellText' })

const props = withDefaults(
  defineProps<{
    text: string
    header: string
    wrap?: boolean
    rowHeight?: number
  }>(),
  {
    wrap: false,
    rowHeight: 40,
  },
)

const emit = defineEmits<{
  (e: 'expand', title: string, content: string): void
}>()

const spanRef = ref<HTMLElement | null>(null)
const isTruncated = ref(false)
const layoutVersion = inject(TABLE_LAYOUT_VERSION_KEY, null)

const maxLines = computed(() => Math.max(1, Math.floor((props.rowHeight - 8) / 16)))

const wrapStyle = computed(() => {
  if (!props.wrap) return undefined
  return {
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical' as const,
    WebkitLineClamp: maxLines.value,
  }
})

function checkTruncation() {
  const el = spanRef.value
  if (!el) return
  if (props.wrap) {
    isTruncated.value = el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1
  } else {
    // scrollWidth > clientWidth means the text overflows the container
    isTruncated.value = el.scrollWidth > el.clientWidth
  }
}

let rafOuter = 0
let rafInner = 0

function cancelPendingRaf() {
  if (rafOuter) {
    cancelAnimationFrame(rafOuter)
    rafOuter = 0
  }
  if (rafInner) {
    cancelAnimationFrame(rafInner)
    rafInner = 0
  }
}

// Double-RAF: first frame = style applied, second frame = layout committed + painted
function checkTruncationDeferred() {
  cancelPendingRaf()
  rafOuter = requestAnimationFrame(() => {
    rafOuter = 0
    rafInner = requestAnimationFrame(() => {
      rafInner = 0
      checkTruncation()
    })
  })
}

onMounted(() => {
  // Defer initial check so table-layout:fixed has committed column widths
  checkTruncationDeferred()
})

onBeforeUnmount(() => {
  cancelPendingRaf()
})

watch(
  () => [props.text, props.wrap, props.rowHeight, layoutVersion?.value],
  checkTruncationDeferred,
)
</script>

<template>
  <div class="flex items-center w-full min-w-0 group/cell-text">
    <span
      ref="spanRef"
      class="flex-1 min-w-0 text-slate-800 dark:text-white"
      :class="
        wrap
          ? 'text-xs leading-4 whitespace-normal wrap-break-word overflow-hidden'
          : 'block truncate text-sm leading-5'
      "
      :style="wrapStyle"
      :title="isTruncated ? text : undefined"
    >
      {{ text }}
    </span>

    <!-- "Ver más" — shown when text still overflows single line or clamped lines -->
    <AliceButton
      v-if="isTruncated"
      variant="primary"
      design="ghost-subtle"
      size="icon-sm"
      :icon="Eye"
      :icon-size="11"
      @click.stop="emit('expand', header, text)"
    >
    </AliceButton>
  </div>
</template>
