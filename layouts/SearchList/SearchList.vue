<script lang="ts">
export interface SearchListOption {
  label: string
  value: string | number
  description?: string
}
</script>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import AliceSearchInput from '../../components/SearchInput/SearchInput.vue'
import AliceText from '../../components/Text/Text.vue'

defineOptions({ name: 'AliceSearchList' })

const props = withDefaults(
  defineProps<{
    /** Título del panel */
    title?: string
    /** Placeholder del buscador */
    searchPlaceholder?: string
    /** Opciones del autocomplete del buscador */
    searchOptions?: SearchListOption[]
    /** Índice del ítem activo (para auto-scroll) */
    activeIndex?: number
    /** Clase CSS que identifica al ítem activo en el DOM */
    activeItemClass?: string
  }>(),
  {
    title: '',
    searchPlaceholder: 'Buscar...',
    searchOptions: () => [],
    activeIndex: -1,
    activeItemClass: 'search-list-active-item',
  },
)

const emit = defineEmits<{
  selectSearch: [result: SearchListOption]
  search: [query: string]
}>()

const searchVal = ref<SearchListOption | null>(null)
const scrollContainerRef = ref<HTMLElement | null>(null)

function handleSelectSearch(result: SearchListOption | null) {
  if (result) {
    emit('selectSearch', result)
    searchVal.value = null
  }
}

function handleSearch(query: string) {
  emit('search', query)
}

// Auto-scroll al ítem activo cuando cambia activeIndex
watch(
  () => props.activeIndex,
  () => {
    nextTick(() => {
      const activeEl = scrollContainerRef.value?.querySelector(
        `.${props.activeItemClass}`,
      ) as HTMLElement | null
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      }
    })
  },
)
</script>

<template>
  <!-- overflow-clip mantiene el clipping visual de las esquinas redondeadas
       sin crear un scroll container que intercepte scrollIntoView -->
  <div class="h-full flex flex-col rounded-xl border border-gray-100 dark:border-white/10 bg-white dark:bg-slate-900" style="overflow: clip;">

    <!-- Header fijo: título + slot adicional + buscador -->
    <div class="shrink-0 flex flex-col gap-3 p-4 border-b border-gray-100 dark:border-white/5">
      <AliceText v-if="title" variant="subtitle" color="default" weight="bold">
        {{ title }}
      </AliceText>
      <slot name="header" />
      <AliceSearchInput
        id="search-list-input"
        :placeholder="searchPlaceholder"
        :results="searchOptions"
        :model-value="searchVal"
        :clearable="true"
        @update:model-value="handleSelectSearch"
        @search="handleSearch"
      />
    </div>

    <!-- Contenedor scroll con ref directo -->
    <div
      ref="scrollContainerRef"
      class="flex-1 min-h-0 overflow-y-auto p-4 flex flex-col gap-0 custom-scrollbar"
    >
      <slot />
    </div>
  </div>
</template>
