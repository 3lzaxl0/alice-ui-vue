<script lang="ts">
export interface SearchListOption {
  label: string
  value: string | number
  description?: string
}
</script>

<script setup lang="ts">
import { ref, watch, nextTick, type ComponentPublicInstance } from 'vue'
import AliceSearchInput from '../../components/SearchInput/SearchInput.vue'
import AliceText from '../../components/Text/Text.vue'
import AliceCard from '../../components/Card/Card.vue'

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
const cardRef = ref<ComponentPublicInstance | null>(null)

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
      const scrollContainer = cardRef.value?.$el?.querySelector('.overflow-y-auto')
      const activeEl = scrollContainer?.querySelector(
        `.${props.activeItemClass}`,
      ) as HTMLElement | null
      if (activeEl) {
        activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
      }
    })
  },
  { immediate: true }
)
</script>

<template>
  <!-- overflow-clip mantiene el clipping visual de las esquinas redondeadas
       sin crear un scroll container que intercepte scrollIntoView -->
  <AliceCard
    ref="cardRef"
    height="full"
    radius="xl"
    shadow="none"
  >
    <!-- Header fijo: título + slot adicional + buscador -->
    <template #header>
      <div class="flex flex-col gap-3 w-full">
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
    </template>

    <!-- Slot por defecto del Card (que automáticamente recibe la clase overflow-y-auto de height="full") -->
    <slot />
  </AliceCard>
</template>
