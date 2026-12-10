<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { Eye } from 'lucide-vue-next'
import AliceButton from '../Button/Button.vue'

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

// Double-RAF: first frame = style applied, second frame = layout committed + painted
function checkTruncationDeferred() {
  requestAnimationFrame(() => {
    requestAnimationFrame(checkTruncation)
  })
}

let ro: ResizeObserver | null = null

onMounted(() => {
  // Defer initial check so table-layout:fixed has committed column widths
  checkTruncationDeferred()
  if (spanRef.value?.parentElement) {
    ro = new ResizeObserver(checkTruncation)
    ro.observe(spanRef.value.parentElement)
  }
})

onUnmounted(() => ro?.disconnect())

watch(() => [props.text, props.wrap, props.rowHeight], checkTruncationDeferred)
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
