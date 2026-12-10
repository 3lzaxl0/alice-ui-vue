<script setup lang="ts" generic="T">
import { ref, computed } from 'vue'
import { Layout, Trash2, Save, RotateCcw, RefreshCw, X } from 'lucide-vue-next'
import AlicePopover from '../../components/Popover/Popover.vue'
import AliceCheckbox from '../../components/Checkbox/Checkbox.vue'
import AliceInput from '../../components/Input/Input.vue'
import AliceButton from '../../components/Button/Button.vue'
import type { Column, TableVariant } from '../../types'

defineOptions({
  name: 'AliceTableVariantsMenu',
})

const props = defineProps<{
  tableId?: string
  columns: Column<T>[]
  hiddenColumns: Set<string>
  allVariants: TableVariant[]
  activeVariantName: string | null
  isActiveVariantDirty?: boolean
}>()

const emit = defineEmits<{
  (e: 'reset-to-default'): void
  (e: 'toggle-column', key: string, visible: boolean): void
  (e: 'save-variant', name: string): void
  (e: 'update-active-variant'): void
  (e: 'delete-variant', name: string): void
  (e: 'apply-variant', variant: TableVariant): void
  (e: 'save-state'): void
}>()

const popoverRef = ref<InstanceType<typeof AlicePopover> | null>(null)
const newVariantName = ref('')

const menuColumns = computed(() => props.columns.filter((c) => !c.hideFromMenu))

const visibleColumnsCount = computed(
  () => props.columns.filter((c) => !props.hiddenColumns.has(String(c.key))).length,
)

function isLastVisibleColumn(col: Column<T>): boolean {
  return !props.hiddenColumns.has(String(col.key)) && visibleColumnsCount.value <= 1
}

function handleToggleColumn(col: Column<T>) {
  if (isLastVisibleColumn(col)) return
  const key = String(col.key)
  emit('toggle-column', key, props.hiddenColumns.has(key))
}

const handleSaveVariant = () => {
  if (!newVariantName.value.trim()) return
  emit('save-variant', newVariantName.value.trim())
  newVariantName.value = ''
}
</script>

<template>
  <AlicePopover ref="popoverRef" placement="bottom-right" :close-onClick="false" mobile-fullscreen teleport>
    <template #trigger>
      <AliceButton
        variant="warning" design="ghost-subtle"
        size="icon"
        title="Vistas y Configuración"
        :icon="Layout"
      />
    </template>

    <div class="w-full md:w-72 p-4 flex flex-col gap-4 text-left origin-top-right">
      <!-- Header -->
      <div
        class="flex items-center justify-between pb-2 border-b border-gray-100 dark:border-slate-700"
      >
        <span class="text-sm font-semibold text-gray-700 dark:text-gray-200"
          >Vistas y Configuración</span
        >

        <AliceButton
          variant="error" design="ghost-subtle"
          size="icon-sm"
          :icon-size="16"
          @click="popoverRef?.close()"
          :icon="X"
        />
      </div>

      <!-- Column Visibility Toggles -->
      <div class="flex flex-col gap-2">
        <span class="text-xs font-bold text-gray-400 uppercase tracking-widest px-1">
          Mostrar/Ocultar Columnas
        </span>
        <div class="flex flex-col gap-1 max-h-40 overflow-y-auto custom-scrollbar p-1">
          <div
            v-for="col in menuColumns"
            :key="String(col.key)"
            class="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-colors"
            :class="
              isLastVisibleColumn(col)
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:bg-gray-50 dark:hover:bg-slate-700/50 cursor-pointer'
            "
            :title="
              isLastVisibleColumn(col)
                ? 'Debe permanecer al menos una columna visible'
                : undefined
            "
            @click.stop="handleToggleColumn(col)"
          >
            <AliceCheckbox
              :model-value="!hiddenColumns.has(String(col.key))"
              :disabled="isLastVisibleColumn(col)"
              @update:model-value="!isLastVisibleColumn(col) && emit('toggle-column', String(col.key), $event)"
            />
            <div class="flex flex-col min-w-0">
              <span
                v-if="col.group"
                class="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-slate-500 truncate leading-tight"
              >
                {{ col.group }}
              </span>
              <span class="text-sm text-gray-600 dark:text-gray-300 truncate">{{ col.header }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Views Section -->
      <div
        v-if="tableId || allVariants.length > 0"
        class="flex flex-col gap-2 pt-2 border-t border-gray-100 dark:border-slate-700"
      >
        <div class="flex items-center justify-between px-1">
          <span class="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Vistas Guardadas
          </span>
          <button
            @click="emit('reset-to-default')"
            class="text-[10px] font-bold text-primary-500 hover:text-primary-700 uppercase tracking-tighter flex items-center gap-1 transition-colors cursor-pointer outline-none"
            title="Restablecer a la configuración original"
          >
            <RotateCcw :size="10" />
            Restablecer
          </button>
        </div>

        <!-- New / Update Variant Input -->
        <div v-if="tableId" class="flex gap-2">
          <AliceInput
            :id="`new-variant-name-${tableId || 'default'}`"
            v-model="newVariantName"
            placeholder="Nueva vista..."
            class="flex-1"
            size="sm"
            @keyup.enter="handleSaveVariant"
          />
          <div class="flex gap-1">
            <AliceButton
              @click="handleSaveVariant"
              :disabled="!newVariantName.trim()"
              variant="primary"
              size="sm"
              class="px-2"
              title="Guardar como nueva vista"
              :icon="Save"
            />
            <AliceButton
              v-if="
                activeVariantName &&
                allVariants.find((v) => v.name === activeVariantName && !v.isPreset)
              "
              @click="emit('update-active-variant')"
              :variant="isActiveVariantDirty ? 'warning' : 'primary'"
              :design="isActiveVariantDirty ? 'solid' : 'ghost-subtle'"
              size="sm"
              class="px-2"
              :title="
                isActiveVariantDirty
                  ? 'Guardar cambios pendientes en la vista actual'
                  : 'Actualizar vista actual'
              "
              :icon="RefreshCw"
            />
          </div>
        </div>

        <!-- Variants List -->
        <div class="flex flex-col gap-1 max-h-40 overflow-y-auto custom-scrollbar p-1">
          <div v-if="allVariants.length === 0" class="text-xs text-gray-400 italic px-1">
            No hay vistas guardadas.
          </div>
          <div
            v-for="(variant, idx) in allVariants"
            :key="idx"
            class="flex items-center justify-between gap-2 group p-2 rounded-lg cursor-pointer transition-colors border"
            :class="[
              activeVariantName === variant.name
                ? 'bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800'
                : 'hover:bg-gray-50 dark:hover:bg-slate-700/50 border-transparent',
            ]"
            @click="emit('apply-variant', variant)"
          >
            <div class="flex items-center gap-2 min-w-0">
              <div
                v-if="activeVariantName === variant.name"
                class="w-1.5 h-1.5 rounded-full shrink-0"
                :class="isActiveVariantDirty ? 'bg-amber-500' : 'bg-primary-500'"
              ></div>
              <span
                class="text-sm truncate"
                :class="
                  activeVariantName === variant.name
                    ? 'text-primary-700 dark:text-primary-300 font-medium'
                    : 'text-gray-700 dark:text-gray-300'
                "
                >{{ variant.label }}</span
              >
              <span
                v-if="activeVariantName === variant.name && isActiveVariantDirty"
                class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 shrink-0 leading-none"
                title="Hay cambios sin guardar respecto a esta vista"
              >
                Modificado
              </span>
            </div>
            <AliceButton
              v-if="!variant.isPreset"
              variant="primary" design="ghost-subtle"
              size="icon-sm"
              :icon-size="14"
              @click.stop="emit('delete-variant', variant.name)"
              class="text-error-400 hover:text-error-600 hover:bg-error-50 dark:hover:bg-error-900/20 shrink-0"
              :icon="Trash2"
            />
          </div>
        </div>
      </div>
    </div>
  </AlicePopover>
</template>
