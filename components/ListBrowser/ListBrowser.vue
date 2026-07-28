<script setup lang="ts" generic="T extends { id: number | string }">
import { computed, type Component } from 'vue'
import AliceInput from '../Input/Input.vue'
import AliceButton from '../Button/Button.vue'
import AliceText from '../Text/Text.vue'
import AliceBadge from '../Badge/Badge.vue'
import AliceDivider from '../Divider/Divider.vue'
import AliceEmpty from '../Empty/Empty.vue'
import { Search, Plus, Package } from 'lucide-vue-next'
import { listBrowserContainerVariants, listBrowserItemVariants } from './ListBrowser.variants'

defineOptions({ name: 'AliceListBrowser' })

interface Props {
  /** Items to display in the list */
  items: T[]
  /** Currently selected item id */
  selectedId?: number | string | null
  /** Width of the list panel */
  width?: 'sm' | 'md' | 'lg'
  /** Search input v-model */
  searchQuery?: string
  /** Placeholder for search input */
  searchPlaceholder?: string
  /** Label for the create button */
  createLabel?: string
  /** Icon for the create button */
  createIcon?: Component
  /** Show the create button */
  showCreate?: boolean
  /** Empty state title */
  emptyTitle?: string
  /** Empty state description */
  emptyDescription?: string
  /** Empty state icon */
  emptyIcon?: Component
}

const props = withDefaults(defineProps<Props>(), {
  selectedId: null,
  width: 'md',
  searchQuery: '',
  searchPlaceholder: 'Buscar...',
  createLabel: 'Nuevo',
  showCreate: true,
  emptyTitle: 'Sin resultados',
  emptyDescription: 'No se encontraron elementos.',
})

const emit = defineEmits<{
  (e: 'select', item: T): void
  (e: 'create'): void
  (e: 'update:searchQuery', value: string): void
}>()

const containerClass = computed(() => listBrowserContainerVariants({ width: props.width }))

const localSearch = computed({
  get: () => props.searchQuery,
  set: (val: string) => emit('update:searchQuery', val)
})
</script>

<template>
  <div :class="containerClass">
    <!-- Search & Create Header -->
    <div class="flex items-center gap-2 shrink-0">
      <AliceInput
        id="list-browser-search"
        v-model="localSearch"
        :placeholder="searchPlaceholder"
        :icon="Search"
        clearable
      />
      <AliceButton
        v-if="showCreate"
        variant="primary"
        size="sm"
        :icon="(createIcon as any) || Plus"
        @click="emit('create')"
      >
        {{ createLabel }}
      </AliceButton>
    </div>

    <!-- Optional controls slot (switches, filters, etc.) -->
    <div v-if="$slots.controls" class="shrink-0 mt-2">
      <slot name="controls" />
    </div>

    <AliceDivider margin="my-3" />

    <!-- Scrollable List -->
    <div class="flex-1 min-h-0 overflow-y-auto custom-scrollbar flex flex-col gap-1.5 p-1">
      <AliceEmpty
        v-if="items.length === 0"
        :icon="(emptyIcon as any) || Package"
        :title="emptyTitle"
        :description="emptyDescription"
        compact
      />

      <div
        v-for="item in items"
        :key="item.id"
        :class="listBrowserItemVariants({ active: selectedId === item.id })"
        @click="emit('select', item)"
      >
        <slot name="item" :item="item" :active="selectedId === item.id">
          <!-- Default fallback: just show id -->
          <AliceText variant="label">{{ item.id }}</AliceText>
        </slot>
      </div>
    </div>
  </div>
</template>
