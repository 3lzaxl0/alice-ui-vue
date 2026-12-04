<script setup lang="ts">
import {
  onMounted,
  onUnmounted,
  ref,
  computed,
  shallowRef,
  watch,
  nextTick,
  toRef,
  type CSSProperties,
} from 'vue'
import { ChevronDown, X, Search } from 'lucide-vue-next'
import AliceLabel from '../Label/Label.vue'
import AliceCheckbox from '../Checkbox/Checkbox.vue'
import {
  useMultiSelect,
  MULTI_SELECT_ITEM_HEIGHT,
  type MultiSelectOption,
} from './useMultiSelect'
import { prepareFuzzyTokens, scoreFuzzyPrepared } from '../../utils/fuzzy'
import { useFilterValidation } from '../FilterPanel/useFilterValidation'

defineOptions({
  name: 'AliceMultiSelect',
})

const props = defineProps<{
  id: string
  modelValue: (string | number)[]
  options: MultiSelectOption[]
  label?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
  enableSelectAll?: boolean
  error?: boolean | string
  errorMessage?: string
  helperText?: string
  searchable?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: (string | number)[]): void
}>()

const searchQuery = ref('')
const searchInputRef = ref<HTMLInputElement | null>(null)

// Pre-normalize labels once per options reference change (avoids .toLowerCase() on every keystroke)
const indexedOptions = computed(() => {
  const src = props.options
  const indexed = new Array<{ option: MultiSelectOption; lower: string }>(src.length)
  for (let i = 0; i < src.length; i++) {
    const opt = src[i]!
    indexed[i] = {
      option: opt,
      lower: opt.label.toLowerCase(),
    }
  }
  return indexed
})

// Use shallowRef to avoid deep Proxy wrapping over thousands of option objects
const filteredOptions = shallowRef<MultiSelectOption[]>(props.options)

function recomputeFilteredOptions() {
  if (!props.searchable || !searchQuery.value) {
    filteredOptions.value = props.options
    return
  }

  const tokens = prepareFuzzyTokens(searchQuery.value)
  if (tokens.length === 0) {
    filteredOptions.value = props.options
    return
  }

  const candidates = indexedOptions.value
  const scored: { option: MultiSelectOption; score: number }[] = []

  for (let i = 0; i < candidates.length; i++) {
    const item = candidates[i]!
    const score = scoreFuzzyPrepared(tokens, item.lower)
    if (score !== null) {
      scored.push({ option: item.option, score })
    }
  }

  scored.sort((a, b) => b.score - a.score)

  const result = new Array<MultiSelectOption>(scored.length)
  for (let i = 0; i < scored.length; i++) {
    result[i] = scored[i]!.option
  }
  filteredOptions.value = result
}

watch([() => props.options, () => props.searchable, searchQuery], recomputeFilteredOptions, {
  immediate: true,
})

const {
  isOpen,
  containerRef,
  buttonRef,
  listboxRef,
  scrollViewportRef,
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
} = useMultiSelect(
  {
    modelValue: toRef(props, 'modelValue'),
    allOptions: toRef(props, 'options'),
    filteredOptions,
    disabled: toRef(props, 'disabled'),
  },
  emit,
)

watch(searchQuery, () => {
  activeIndex.value = -1
  resetScroll()
})

useFilterValidation(props)

// --- Teleport / Positioning Logic ---
const dropdownStyle = ref<CSSProperties>({
  position: 'fixed',
  zIndex: 9999,
  pointerEvents: 'none',
  opacity: 0,
})

function updateDropdownPosition() {
  if (!isOpen.value || !buttonRef.value) return

  const rect = buttonRef.value.getBoundingClientRect()
  const spaceBelow = window.innerHeight - rect.bottom
  const spaceAbove = rect.top
  const estimatedDropdownHeight = 320

  const style: CSSProperties = {
    position: 'fixed',
    left: `${rect.left}px`,
    width: `${rect.width}px`,
    zIndex: 9999,
    opacity: 1,
    pointerEvents: 'auto',
  }

  if (spaceBelow < estimatedDropdownHeight && spaceAbove > spaceBelow) {
    style.bottom = `${window.innerHeight - rect.top + 4}px`
    style.transformOrigin = 'bottom'
    style.top = undefined
  } else {
    style.top = `${rect.bottom + 4}px`
    style.transformOrigin = 'top'
    style.bottom = undefined
  }

  dropdownStyle.value = style
}

// Ignore scroll events originating inside the dropdown's own virtualized list
function handleWindowScroll(e: Event) {
  if (listboxRef.value && e.target instanceof Node && listboxRef.value.contains(e.target)) {
    return
  }
  updateDropdownPosition()
}

const windowScrollOpts: AddEventListenerOptions = { capture: true, passive: true }
const windowResizeOpts: AddEventListenerOptions = { passive: true }

watch(isOpen, async (val) => {
  if (val) {
    if (props.searchable) {
      await nextTick()
      setTimeout(() => searchInputRef.value?.focus(), 50)
    }
    await nextTick()
    updateDropdownPosition()
    window.addEventListener('scroll', handleWindowScroll, windowScrollOpts)
    window.addEventListener('resize', updateDropdownPosition, windowResizeOpts)
  } else {
    searchQuery.value = ''
    window.removeEventListener('scroll', handleWindowScroll, windowScrollOpts)
    window.removeEventListener('resize', updateDropdownPosition, windowResizeOpts)
  }
})

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('scroll', handleWindowScroll, windowScrollOpts)
  window.removeEventListener('resize', updateDropdownPosition, windowResizeOpts)
})
</script>

<template>
  <div class="flex flex-col gap-0 w-full relative group" ref="containerRef">
    <AliceLabel v-if="label" :for="id" :disabled="disabled" :error="!!error || !!errorMessage">
      {{ label }}
    </AliceLabel>

    <div
      ref="buttonRef"
      role="combobox"
      :aria-expanded="isOpen"
      :aria-disabled="disabled"
      aria-haspopup="listbox"
      :aria-controls="isOpen ? `${id}-listbox` : undefined"
      :tabindex="disabled ? -1 : 0"
      @click="toggleOpen"
      @keydown="handleKeydown"
      class="h-alice-input-height px-3 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-between gap-2 transition-all duration-300 rounded-alice-md relative pr-9 outline-none"
      :class="[
        disabled
          ? 'opacity-50 cursor-not-allowed bg-gray-50 dark:bg-slate-900 pointer-events-none'
          : 'cursor-pointer hover:border-primary-500/50 focus-within:border-primary-500 focus-within:ring-2 focus-within:ring-primary-500/20',
        isOpen ? 'border-primary-500 ring-2 ring-primary-500/20' : '',
        !!error || !!errorMessage
          ? 'border-error-500 dark:border-error-400 focus-within:ring-error-500/20 focus-within:border-error-500 dark:focus-within:border-error-400'
          : '',
      ]"
      :title="modelValue.length > 1 ? fullSelectionLabel : undefined"
    >
      <!-- Selection Content -->
      <div class="flex items-center gap-2 overflow-hidden w-full">
        <span v-if="modelValue.length === 0" class="text-gray-400 text-sm truncate">
          {{ placeholder || 'Seleccionar...' }}
        </span>

        <div v-else class="flex items-center gap-2 overflow-hidden w-full">
          <span class="text-sm text-gray-900 dark:text-white font-medium truncate">
            {{ selectedDisplay }}
          </span>
        </div>
      </div>

      <!-- Action Icons (Fixed on right) -->
      <div class="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-0.5">
        <button
          v-if="modelValue.length > 0 && !disabled"
          type="button"
          @click="clearAll"
          class="p-1 hover:bg-error-50 dark:hover:bg-error-900/20 text-gray-400 hover:text-error-600 dark:hover:text-error-400 rounded-lg transition-colors flex items-center justify-center"
          title="Limpiar todo"
        >
          <X :size="14" />
        </button>

        <ChevronDown
          :size="16"
          class="text-gray-400 transition-transform duration-200"
          :class="{ 'rotate-180': isOpen }"
        />
      </div>
    </div>

    <!-- Dropdown (Teleported to body) -->
    <Teleport to="body">
      <transition name="alice-pop">
        <div
          v-if="isOpen"
          :id="`${id}-listbox`"
          ref="listboxRef"
          role="listbox"
          aria-multiselectable="true"
          :style="dropdownStyle"
          class="bg-white dark:bg-slate-900 border border-gray-100 dark:border-white/10 shadow-xl overflow-hidden flex flex-col rounded-alice-md"
        >
          <!-- Search Input -->
          <div
            v-if="searchable"
            class="p-2 border-b border-gray-50 dark:border-white/5 bg-gray-50/30 dark:bg-white/5"
          >
            <div class="relative">
              <Search class="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" :size="14" />
              <input
                ref="searchInputRef"
                v-model="searchQuery"
                type="text"
                class="w-full pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-slate-800 border border-gray-200 dark:border-white/10 rounded-lg outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all text-gray-900 dark:text-white"
                placeholder="Escribe para buscar..."
                @click.stop
                @keydown.stop="handleKeydown"
              />
            </div>
          </div>

          <!-- Pinned Select All Header (stays visible while virtual scrolling) -->
          <div
            v-if="enableSelectAll && filteredOptions.length > 0"
            @click="toggleAll"
            class="px-3 py-2 text-sm cursor-pointer flex items-center gap-2 border-b border-gray-100 dark:border-white/10 font-bold text-gray-900 dark:text-gray-100 bg-gray-50/60 dark:bg-slate-800/60 hover:bg-gray-100 dark:hover:bg-slate-700 transition-colors select-none shrink-0"
          >
            <AliceCheckbox
              :model-value="allSelected"
              :indeterminate="someSelected && !allSelected"
              class="pointer-events-none"
            />
            <span class="truncate">Seleccionar Todos ({{ filteredOptions.length }})</span>
          </div>

          <!-- Virtualized Options Viewport -->
          <div
            ref="scrollViewportRef"
            class="max-h-60 overflow-y-auto custom-scrollbar"
            @scroll.passive="handleListScroll"
          >
            <template v-if="filteredOptions.length > 0">
              <div
                :style="{
                  paddingTop: `${virtualState.paddingTop}px`,
                  paddingBottom: `${virtualState.paddingBottom}px`,
                }"
              >
                <div
                  v-for="{ option, index } in virtualItems"
                  :key="option.value"
                  role="option"
                  :aria-selected="selectedSet.has(option.value)"
                  :aria-setsize="filteredOptions.length"
                  :aria-posinset="index + 1"
                  :style="{ height: `${MULTI_SELECT_ITEM_HEIGHT}px` }"
                  @click="toggleOption(option.value)"
                  class="px-3 text-sm cursor-pointer flex items-center justify-between transition-colors border-l-2 outline-none select-none"
                  :class="[
                    selectedSet.has(option.value)
                      ? 'bg-primary-50/80 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-primary-600 dark:border-primary-400 font-medium'
                      : 'bg-white dark:bg-slate-900 hover:bg-gray-50 dark:hover:bg-slate-700/50 text-gray-700 dark:text-gray-200 border-transparent',
                    index === activeIndex
                      ? 'bg-gray-100 dark:bg-slate-800 ring-2 ring-inset ring-primary-500/50'
                      : '',
                  ]"
                >
                  <div class="flex items-center gap-2 flex-1 min-w-0">
                    <AliceCheckbox
                      :model-value="selectedSet.has(option.value)"
                      class="pointer-events-none"
                    />
                    <span class="truncate">{{ option.label }}</span>
                  </div>
                </div>
              </div>
            </template>

            <div
              v-else
              class="px-4 py-6 text-sm text-gray-400 text-center italic"
            >
              {{ searchQuery ? 'No hay coincidencias' : 'No hay opciones disponibles' }}
            </div>
          </div>
        </div>
      </transition>
    </Teleport>

    <!-- Feedback Messages -->
    <p
      v-if="error && typeof error === 'string'"
      class="mt-1 text-xs text-error-500 dark:text-error-400 font-medium whitespace-pre-wrap"
    >
      {{ error }}
    </p>
    <p
      v-else-if="errorMessage"
      class="mt-1 text-xs text-error-500 dark:text-error-400 font-medium whitespace-pre-wrap"
    >
      {{ errorMessage }}
    </p>
    <p
      v-else-if="helperText"
      class="mt-1 text-xs text-slate-500 dark:text-slate-400 whitespace-pre-wrap"
    >
      {{ helperText }}
    </p>
  </div>
</template>
