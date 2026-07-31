<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ref } from 'vue'
import AliceListBrowser from './ListBrowser.vue'
import AliceText from '../Text/Text.vue'
import AliceFlex from '../Flex/Flex.vue'

const props = defineProps<{ stateProps?: Record<string, any>; slotContent?: string; label?: string }>()

const selectedId = ref<number | string | null>(props.stateProps?.selectedId ?? 1)
const searchQuery = ref('')
</script>

<template>
  <AliceListBrowser
    v-bind="props.stateProps"
    :items="(props.stateProps?.items as any[]) || []"
    :selected-id="selectedId"
    v-model:search-query="searchQuery"
    @select="(item: any) => selectedId = item.id"
  >
    <template #item="{ item, active }">
      <AliceFlex justify="between" align="center" class="w-full py-1">
        <AliceText variant="body" weight="medium" :color="active ? 'primary' : 'default'">
          {{ item.name || item.title || item.id }}
        </AliceText>
      </AliceFlex>
    </template>
  </AliceListBrowser>
</template>
