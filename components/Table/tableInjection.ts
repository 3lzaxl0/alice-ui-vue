import type { InjectionKey, Ref } from 'vue'

export const TABLE_LAYOUT_VERSION_KEY: InjectionKey<Ref<number>> = Symbol(
  'alice-table-layout-version',
)
