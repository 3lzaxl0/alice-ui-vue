<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import { AlicePageHeader, AliceButton, AliceEmpty, AliceContainer } from '@shared/alice-ui'
import { Users } from 'lucide-vue-next'

defineProps<{ demoState: Record<string, any> }>()

const isRefreshing = ref(false)

function handleRefresh() {
  isRefreshing.value = true
  setTimeout(() => (isRefreshing.value = false), 1500)
}
</script>

<template>
  <AliceContainer padding="sm" border-style="dashed">
    <AlicePageHeader
      :title="demoState.title || 'Título de la Página'"
      :description="demoState.description"
      :icon="Users"
      :show-refresh="demoState.showRefresh ?? false"
      :refreshing="demoState.refreshing ?? isRefreshing"
      @refresh="handleRefresh"
    >
      <template #actions>
        <AliceButton variant="primary" size="sm">Nuevo</AliceButton>
      </template>
    </AlicePageHeader>

    <!-- Preview content area -->
    <!-- <div class="px-6 py-4 border-t border-gray-100 dark:border-white/5">
      <div class="h-24 rounded-lg bg-gray-50 dark:bg-slate-800 border border-dashed border-gray-200 dark:border-white/10 flex items-center justify-center">
        <span class="text-sm text-gray-400 dark:text-gray-500">Contenido de la página</span>
      </div>
    </div> -->
    <AliceEmpty class="m-2" description="Contenido de la página"/>
  </AliceContainer>
</template>
