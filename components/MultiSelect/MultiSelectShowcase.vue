<script setup lang="ts">
/* eslint-disable @typescript-eslint/no-explicit-any */
import { computed, ref, watch } from 'vue'
import { AliceMultiSelect, AliceFlex } from '@shared/alice-ui'

const props = defineProps<{ stateProps: Record<string, any>, slotContent?: string, label?: string }>()

const localValue = ref<(string | number)[]>(
  Array.isArray(props.stateProps.modelValue) ? [...props.stateProps.modelValue] : [],
)

watch(
  () => props.stateProps.modelValue,
  (val) => {
    if (Array.isArray(val)) localValue.value = [...val]
  },
)

const resolvedOptions = computed(() => {
  const stressCount = Number(props.stateProps.stressCount || 0)
  if (stressCount > 0) {
    return Array.from({ length: stressCount }, (_, i) => ({
      label: `${String(10000000 + i)} - Colaborador #${i + 1}`,
      value: `emp-${i + 1}`,
    }))
  }
  return props.stateProps.options || []
})

const cleanProps = computed(() => {
  const { stressCount: _unused, modelValue: _mv, options: _opt, ...rest } = props.stateProps
  return rest
})
</script>

<template>
  <AliceFlex :expanded="true" class="max-w-sm">
    <AliceMultiSelect
      v-bind="cleanProps"
      v-model="localValue"
      :id="stateProps.id || 'showcase-multiselect'"
      :options="resolvedOptions"
    />
  </AliceFlex>
</template>
