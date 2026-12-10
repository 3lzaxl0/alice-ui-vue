import {
  ref,
  computed,
  shallowRef,
  watch,
  nextTick,
  onMounted,
  onActivated,
  onUnmounted,
  type Ref,
} from 'vue'

export function useVirtualScroll<T>(
  processedData: Ref<T[]>,
  hasBoundedViewport: Ref<boolean>,
  pagination: Ref<boolean>,
  rowHeight: Ref<number>,
  buffer: Ref<number>,
) {
  const scrollTop = ref(0)
  const viewportHeight = ref(600)
  const viewportWidth = ref(0)
  const isScrolledLeft = ref(false)
  const isScrolledRight = ref(false)
  const scrollViewport = ref<HTMLElement | null>(null)

  // Virtual scroll is ONLY active when pagination is off AND the table's scrollViewport
  // itself has a bounded vertical height (mode="auto", visibleRows, or fullscreen).
  // In unbounded mode="fixed" tables inside page scroll, scrollViewport never scrolls vertically.
  const isVirtual = computed(() => !pagination.value && hasBoundedViewport.value)

  const virtualState = computed(() => {
    const count = processedData.value.length

    if (!isVirtual.value || count === 0) {
      return {
        startIndex: 0,
        endIndex: count,
        paddingTop: 0,
        paddingBottom: 0,
      }
    }

    const rh = Math.max(1, rowHeight.value)
    const vh = Math.max(rh, viewportHeight.value)
    const buf = Math.max(1, buffer.value)

    // Clamp scrollTop against total content height so shrinking datasets (e.g. filtering)
    // never produce startIndex >= count (blank rows until manual scroll).
    const maxScrollTop = Math.max(0, count * rh - vh)
    const effectiveScrollTop = Math.min(Math.max(0, scrollTop.value), maxScrollTop)

    const visibleCount = Math.ceil(vh / rh)
    const rawStart = Math.floor(effectiveScrollTop / rh)
    const startIndex = Math.max(0, rawStart - buf)
    const endIndex = Math.min(count, rawStart + visibleCount + buf)

    return {
      startIndex,
      endIndex,
      paddingTop: startIndex * rh,
      paddingBottom: Math.max(0, (count - endIndex) * rh),
    }
  })

  // Use shallowRef + manual slice to avoid deep reactive overhead on large arrays
  const virtualData = shallowRef<T[]>([])

  function syncSlice() {
    const state = virtualState.value
    virtualData.value = processedData.value.slice(state.startIndex, state.endIndex)
  }

  watch(virtualState, syncSlice, { immediate: true })

  // Recompute slice & reconcile DOM scrollTop when data or rowHeight changes
  watch([processedData, rowHeight, isVirtual], () => {
    nextTick(() => {
      updateViewport()
      const el = scrollViewport.value
      if (el) {
        const count = processedData.value.length
        const rh = Math.max(1, rowHeight.value)
        const maxScrollTop = Math.max(0, count * rh - viewportHeight.value)
        if (el.scrollTop > maxScrollTop) {
          el.scrollTop = maxScrollTop
        }
        scrollTop.value = el.scrollTop
      }
      syncSlice()
    })
  })

  // RAF-throttled scroll handler for smooth 60/120fps scrolling
  let ticking = false

  function updateHorizontalScroll(el: HTMLElement | null = scrollViewport.value) {
    if (!el) return
    const cw = el.clientWidth
    const sw = el.scrollWidth
    const sl = el.scrollLeft
    if (cw > 0) {
      viewportWidth.value = cw
    }
    isScrolledLeft.value = sl > 1
    isScrolledRight.value = cw > 0 && sl + cw < sw - 2
  }

  function handleScroll(e: Event) {
    const target = e.target as HTMLElement
    if (!ticking) {
      ticking = true
      requestAnimationFrame(() => {
        scrollTop.value = target.scrollTop
        updateHorizontalScroll(target)
        ticking = false
      })
    }
  }

  const updateViewport = () => {
    const el = scrollViewport.value
    if (!el) return
    const h = el.clientHeight
    // Ignore 0px measurements emitted when inside inactive <KeepAlive> or `display: none` tabs
    if (h > 0) {
      viewportHeight.value = h
    }
    updateHorizontalScroll(el)
  }

  let resizeObserver: ResizeObserver | null = null

  function attachObserver(el: HTMLElement | null) {
    resizeObserver?.disconnect()
    resizeObserver = null
    if (!el) return

    updateViewport()
    scrollTop.value = el.scrollTop

    resizeObserver = new ResizeObserver(() => {
      updateViewport()
      scrollTop.value = el.scrollTop
    })
    resizeObserver.observe(el)
    const tableEl = el.querySelector('table')
    if (tableEl) {
      resizeObserver.observe(tableEl)
    }
  }

  onMounted(() => {
    attachObserver(scrollViewport.value)
  })

  onActivated(() => {
    nextTick(() => {
      updateViewport()
      if (scrollViewport.value) {
        scrollTop.value = scrollViewport.value.scrollTop
      }
      syncSlice()
    })
  })

  onUnmounted(() => {
    resizeObserver?.disconnect()
    resizeObserver = null
  })

  // Re-attach observer if the viewport ref changes (e.g. Teleport to body for fullscreen)
  watch(scrollViewport, (el) => {
    attachObserver(el)
  })

  return {
    scrollViewport,
    scrollTop,
    viewportHeight,
    viewportWidth,
    isScrolledLeft,
    isScrolledRight,
    virtualState,
    virtualData,
    isVirtual,
    handleScroll,
    updateViewport,
    updateHorizontalScroll,
  }
}
