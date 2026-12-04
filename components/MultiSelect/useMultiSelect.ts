import { ref, computed, shallowRef, watch, onUnmounted, type Ref } from 'vue'

export interface MultiSelectOption {
  label: string
  value: string | number
}

export interface VirtualMultiSelectItem {
  option: MultiSelectOption
  index: number
}

export const MULTI_SELECT_ITEM_HEIGHT = 38
const VIRTUAL_BUFFER = 6
const DEFAULT_VIEWPORT_HEIGHT = 240
const MAX_TOOLTIP_ITEMS = 15

export function useMultiSelect(
  params: {
    modelValue: Ref<(string | number)[]>
    allOptions: Ref<MultiSelectOption[]>
    filteredOptions: Ref<MultiSelectOption[]>
    disabled: Ref<boolean | undefined>
  },
  emit: {
    (e: 'update:modelValue', value: (string | number)[]): void
  },
) {
  const { modelValue, allOptions, filteredOptions, disabled } = params

  const isOpen = ref(false)
  const containerRef = ref<HTMLElement | null>(null)
  const listboxRef = ref<HTMLElement | null>(null)
  const scrollViewportRef = ref<HTMLElement | null>(null)
  const buttonRef = ref<HTMLElement | null>(null)

  // Accessibility state (index within filteredOptions)
  const activeIndex = ref(-1)

  // --- O(1) Lookup Structures ---
  const selectedSet = computed<Set<string | number>>(() => new Set(modelValue.value))

  const labelByValue = computed<Map<string | number, string>>(() => {
    const map = new Map<string | number, string>()
    const list = allOptions.value
    for (let i = 0; i < list.length; i++) {
      const opt = list[i]!
      map.set(opt.value, opt.label)
    }
    return map
  })

  const selectedDisplay = computed(() => {
    const count = modelValue.value.length
    if (count === 0) return ''

    const firstVal = modelValue.value[0]!
    const firstLabel = labelByValue.value.get(firstVal) ?? String(firstVal)
    if (count === 1) return firstLabel

    return `${firstLabel}, +${count - 1}`
  })

  const fullSelectionLabel = computed(() => {
    const selected = modelValue.value
    const count = selected.length
    if (count <= 1) return ''
    if (count > MAX_TOOLTIP_ITEMS) {
      return `${count} elementos seleccionados`
    }

    const map = labelByValue.value
    const labels: string[] = []
    for (let i = 0; i < count; i++) {
      const val = selected[i]!
      labels.push(map.get(val) ?? String(val))
    }
    return labels.join(', ')
  })

  // --- Filter-aware Select All Metrics in Single O(N) Set Pass ---
  const filteredSelectionCount = computed(() => {
    const currentFiltered = filteredOptions.value
    const set = selectedSet.value
    if (currentFiltered.length === 0 || set.size === 0) return 0

    // Fast path when unfiltered and all values come from allOptions
    if (currentFiltered.length === allOptions.value.length && set.size === allOptions.value.length) {
      return currentFiltered.length
    }

    let count = 0
    for (let i = 0; i < currentFiltered.length; i++) {
      if (set.has(currentFiltered[i]!.value)) count++
    }
    return count
  })

  const someSelected = computed(() => filteredSelectionCount.value > 0)
  const allSelected = computed(
    () =>
      filteredOptions.value.length > 0 &&
      filteredSelectionCount.value === filteredOptions.value.length,
  )

  function toggleAll() {
    if (disabled.value) return
    const currentFiltered = filteredOptions.value
    if (currentFiltered.length === 0) return

    const isUnfiltered = currentFiltered.length === allOptions.value.length

    if (allSelected.value) {
      if (isUnfiltered) {
        emit('update:modelValue', [])
        return
      }
      // Remove only the currently filtered options, preserving outside selections
      const toRemove = new Set<string | number>()
      for (let i = 0; i < currentFiltered.length; i++) {
        toRemove.add(currentFiltered[i]!.value)
      }
      emit(
        'update:modelValue',
        modelValue.value.filter((val) => !toRemove.has(val)),
      )
    } else {
      if (isUnfiltered) {
        const allValues = new Array<string | number>(currentFiltered.length)
        for (let i = 0; i < currentFiltered.length; i++) {
          allValues[i] = currentFiltered[i]!.value
        }
        emit('update:modelValue', allValues)
        return
      }
      // Add missing filtered options while preserving existing selections
      const set = selectedSet.value
      const next = modelValue.value.slice()
      for (let i = 0; i < currentFiltered.length; i++) {
        const val = currentFiltered[i]!.value
        if (!set.has(val)) next.push(val)
      }
      emit('update:modelValue', next)
    }
  }

  function toggleOption(value: string | number) {
    if (disabled.value) return
    if (selectedSet.value.has(value)) {
      emit(
        'update:modelValue',
        modelValue.value.filter((v) => v !== value),
      )
    } else {
      emit('update:modelValue', [...modelValue.value, value])
    }
  }

  function clearAll(event: Event) {
    event.stopPropagation()
    if (disabled.value) return
    emit('update:modelValue', [])
    if (!isOpen.value) {
      buttonRef.value?.focus()
    }
  }

  // --- Virtual Scroll State (modeled on AliceTable useVirtualScroll) ---
  const scrollTop = ref(0)
  const viewportHeight = ref(DEFAULT_VIEWPORT_HEIGHT)
  let scrollTicking = false
  let resizeObserver: ResizeObserver | null = null

  const virtualState = computed(() => {
    const count = filteredOptions.value.length
    if (count === 0) {
      return {
        startIndex: 0,
        endIndex: 0,
        paddingTop: 0,
        paddingBottom: 0,
      }
    }

    const vh = viewportHeight.value || DEFAULT_VIEWPORT_HEIGHT
    const st = scrollTop.value
    const visibleCount = Math.ceil(vh / MULTI_SELECT_ITEM_HEIGHT)
    const rawStart = Math.floor(st / MULTI_SELECT_ITEM_HEIGHT)
    const startIndex = Math.max(0, rawStart - VIRTUAL_BUFFER)
    const endIndex = Math.min(count, rawStart + visibleCount + VIRTUAL_BUFFER)

    return {
      startIndex,
      endIndex,
      paddingTop: startIndex * MULTI_SELECT_ITEM_HEIGHT,
      paddingBottom: Math.max(0, (count - endIndex) * MULTI_SELECT_ITEM_HEIGHT),
    }
  })

  const virtualItems = shallowRef<VirtualMultiSelectItem[]>([])

  function syncVirtualItems() {
    const list = filteredOptions.value
    const { startIndex, endIndex } = virtualState.value
    const len = Math.max(0, endIndex - startIndex)
    const slice = new Array<VirtualMultiSelectItem>(len)
    for (let i = 0; i < len; i++) {
      const idx = startIndex + i
      slice[i] = { option: list[idx]!, index: idx }
    }
    virtualItems.value = slice
  }

  watch([virtualState, filteredOptions], syncVirtualItems, { immediate: true })

  function handleListScroll(e: Event) {
    const target = e.target as HTMLElement
    if (!scrollTicking) {
      scrollTicking = true
      requestAnimationFrame(() => {
        scrollTop.value = target.scrollTop
        scrollTicking = false
      })
    }
  }

  function resetScroll() {
    scrollTop.value = 0
    if (scrollViewportRef.value) {
      scrollViewportRef.value.scrollTop = 0
    }
  }

  watch(scrollViewportRef, (el) => {
    resizeObserver?.disconnect()
    resizeObserver = null
    if (el) {
      viewportHeight.value = el.clientHeight || DEFAULT_VIEWPORT_HEIGHT
      scrollTop.value = el.scrollTop
      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (scrollViewportRef.value) {
            viewportHeight.value = scrollViewportRef.value.clientHeight || DEFAULT_VIEWPORT_HEIGHT
          }
        })
        resizeObserver.observe(el)
      }
    }
  })

  onUnmounted(() => {
    resizeObserver?.disconnect()
    resizeObserver = null
  })

  // --- Open / Close & Keyboard Navigation ---
  function toggleOpen() {
    if (disabled.value) return
    isOpen.value = !isOpen.value
    if (isOpen.value) {
      activeIndex.value = -1
      scrollTop.value = 0
    } else {
      buttonRef.value?.focus()
    }
  }

  function close() {
    isOpen.value = false
    activeIndex.value = -1
  }

  function handleClickOutside(e: MouseEvent) {
    if (!isOpen.value) return
    const target = e.target as Node
    const insideContainer = containerRef.value?.contains(target)
    const insideListbox = listboxRef.value?.contains(target)
    if (!insideContainer && !insideListbox) {
      close()
    }
  }

  // O(1) mathematical scroll-into-view compatible with virtualized items
  function scrollActiveIntoView() {
    const viewport = scrollViewportRef.value
    if (!viewport || activeIndex.value < 0) return

    const itemTop = activeIndex.value * MULTI_SELECT_ITEM_HEIGHT
    const itemBottom = itemTop + MULTI_SELECT_ITEM_HEIGHT
    const viewTop = viewport.scrollTop
    const viewHeight = viewport.clientHeight || DEFAULT_VIEWPORT_HEIGHT
    const viewBottom = viewTop + viewHeight

    if (itemTop < viewTop) {
      viewport.scrollTop = itemTop
      scrollTop.value = itemTop
    } else if (itemBottom > viewBottom) {
      const nextTop = itemBottom - viewHeight
      viewport.scrollTop = nextTop
      scrollTop.value = nextTop
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (disabled.value) return

    if (!isOpen.value) {
      if (
        event.key === 'ArrowDown' ||
        event.key === 'ArrowUp' ||
        event.key === 'Enter' ||
        event.key === ' '
      ) {
        event.preventDefault()
        toggleOpen()
      }
      return
    }

    const maxIndex = filteredOptions.value.length - 1

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        if (maxIndex >= 0) {
          activeIndex.value = activeIndex.value < maxIndex ? activeIndex.value + 1 : 0
          scrollActiveIntoView()
        }
        break
      case 'ArrowUp':
        event.preventDefault()
        if (maxIndex >= 0) {
          activeIndex.value = activeIndex.value > 0 ? activeIndex.value - 1 : maxIndex
          scrollActiveIntoView()
        }
        break
      case ' ':
        // Allow typing spaces inside the search input without toggling options
        if (event.target instanceof HTMLInputElement) return
        event.preventDefault()
        if (activeIndex.value >= 0 && activeIndex.value <= maxIndex) {
          const option = filteredOptions.value[activeIndex.value]
          if (option) toggleOption(option.value)
        }
        break
      case 'Enter':
        event.preventDefault()
        if (activeIndex.value >= 0 && activeIndex.value <= maxIndex) {
          const option = filteredOptions.value[activeIndex.value]
          if (option) toggleOption(option.value)
        } else {
          close()
          buttonRef.value?.focus()
        }
        break
      case 'Escape':
        event.preventDefault()
        close()
        buttonRef.value?.focus()
        break
    }
  }

  return {
    isOpen,
    containerRef,
    listboxRef,
    scrollViewportRef,
    buttonRef,
    activeIndex,
    selectedSet,
    selectedDisplay,
    fullSelectionLabel,
    someSelected,
    allSelected,
    virtualState,
    virtualItems,
    handleListScroll,
    resetScroll,
    toggleAll,
    toggleOption,
    clearAll,
    toggleOpen,
    handleClickOutside,
    handleKeydown,
  }
}
