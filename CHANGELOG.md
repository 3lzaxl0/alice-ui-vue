# Registro de Cambios en Alice UI (`src/shared/alice-ui`)

Este archivo registra mejoras, nuevas props y correcciones realizadas en los componentes locales de **Alice UI** dentro de este proyecto, para considerarlas al actualizar la librería oficial, su documentación y su suite de pruebas.

---

## 1. `AliceIcon` — Nuevas props `design` (`soft` | `filled`) y `strokeWidth`

- **Archivos modificados**:
  - `components/Icon/Icon.variants.ts`
  - `components/Icon/Icon.vue`
  - `components/Icon/Icon.meta.ts`
- **Descripción**:
  - Se agregó la prop opcional `design?: 'soft' | 'filled'` (valor por defecto: `'soft'`, compatible hacia atrás).
  - `soft`: mantiene el comportamiento original (fondo suave con ícono del color semántico).
  - `filled`: usa el color semántico fuerte como fondo (`bg-*-500` / `dark:bg-*-600`) y el ícono en blanco (`text-white`), mejorando la visibilidad en celdas compactas (por ejemplo, indicadores booleanos Check / X en tablas).
  - Se agregó `strokeWidth?: number` (por defecto `2`) para controlar el grosor del trazo SVG en íconos pequeños.
- **Ejemplo de uso**:
  ```vue
  <AliceIcon :icon="Check" variant="success" design="filled" size="xs" radius="full" :icon-size="15" :stroke-width="3" />
  <AliceIcon :icon="X" variant="error" design="filled" size="xs" radius="full" :icon-size="15" :stroke-width="3" />
  ```
- **Pendiente para documentación / pruebas en librería**:
  - Verificar contraste de todas las variantes (`primary`, `success`, `warning`, `error`, `info`, `neutral`, `ghost`) en modo claro y oscuro con `design="filled"`.
  - Agregar casos en `IconShowcase.vue` / `IconSandbox.vue`.

---

## 2. `AliceTable` y `AliceListView` — Grouped Headers, Row Grouping (`groupBy`), `showDividers` y mejoras responsive

- **Archivos modificados**:
  - `types.ts` (`Column<T>.group?: string`)
  - `components/Table/Table.variants.ts` (`groupHeaderCell`)
  - `components/Table/TableHeader.vue` y `components/Table/TableHeaderCell.vue`
  - `components/Table/composables/useTableGroups.ts` (nuevo composable para agrupación de filas `groupBy`)
  - `components/Table/TableBody.vue` (renderizado de filas separadoras de sección colapsables con `sticky left-0`)
  - `components/Table/Table.vue` (`<colgroup>`, props `groupBy` y `collapsibleGroups`, reenvío de `slotProps` en `#toolbar-actions`)
  - `components/Table/TableToolbar.vue` (corrección `min-w-200` → `min-w-44 max-w-[calc(100vw-2rem)]`, `teleport` en popover móvil y prop de slot `:is-mobile`)
  - `components/Table/TableVariantsMenu.vue` (muestra `col.group` encima de `col.header` en el selector de columnas)
  - `components/Table/composables/useTableExport.ts` (exportación Excel con cabeceras combinadas de 2 filas y filas de sección agrupadas cuando se define `groupBy`)
  - `components/Table/Table.meta.ts`
  - `layouts/ListView/ListView.vue` y `layouts/ListView/ListView.meta.ts` (props `showDividers`, `groupBy`, `collapsibleGroups` y reenvío de `slotProps` en `#table-actions`)
- **Descripción**:
  - **Grouped Headers**: Al definir `group: string` en `Column<T>`, `AliceTable` renderiza automáticamente un `<thead>` de 2 filas combinando columnas contiguas visibles mediante `colspan` y aplicando `rowspan="2"` a columnas sin grupo. Si ninguna columna define `group`, mantiene el renderizado original de 1 fila sin costo adicional.
  - **Row Grouping (`groupBy` y `collapsibleGroups`)**: Al pasar `groupBy="propiedad"` en `AliceTable` o `AliceListView`, los registros se agrupan bajo filas separadoras de sección a ancho completo con soporte colapsable al hacer clic, etiqueta `sticky left-0` ante scroll horizontal y compatibilidad total $O(1)$ con `useVirtualScroll` y exportación a Excel.
  - **`<colgroup>`**: Garantiza anchos individuales y redimensionamiento correcto bajo `table-layout: fixed` incluso con celdas `colspan`.
  - **Toolbar móvil**: Corrige el desbordamiento horizontal en mobile (`min-w-200` equivalía a `800px` en Tailwind v4) y expone `{ isMobile }` en el slot `#toolbar-actions` / `#table-actions` para adaptar tamaños de botones (`sm` en desktop, `md` en mobile).
- **Pendiente para documentación / pruebas en librería**:
  - Agregar ejemplos interactivos de *Grouped Headers* y *Row Grouping (`groupBy`)* en `TableShowcase.vue` y `Table.meta.ts`.
  - Probar drag-and-drop de columnas, colapso/expansión de grupos de filas con virtual scroll activo, ocultar/mostrar columnas de un grupo, columnas `frozen` con grupos y exportación a Excel.

---

## 3. `AliceActivityItem` — Nueva prop `truncate` (`boolean`)

- **Archivos modificados**:
  - `components/ActivityItem/ActivityItem.vue`
  - `components/ActivityItem/ActivityItem.meta.ts`
- **Descripción**:
  - Se agregó la prop opcional `truncate?: boolean` (valor por defecto: `true`, compatible hacia atrás).
  - Cuando `:truncate="false"`, el título y subtítulo permiten múltiples líneas (`whitespace-normal wrap-break-word`) y el ícono se alinea arriba (`items-start`) en lugar de centrarse verticalmente.
- **Ejemplo de uso**:
  ```vue
  <AliceActivityItem :icon="MessageSquareText" :title="observacionLarga" :subtitle="fecha" variant="warning" :truncate="false" />
  ```
- **Pendiente para documentación / pruebas en librería**:
  - Agregar demo con texto multilínea (`truncate: false`) en `ActivityItemShowcase.vue` y `ActivityItemSandbox.vue`.
