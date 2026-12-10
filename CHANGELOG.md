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

---

## 4. `AliceMultiSelect` y `fuzzy.ts` — Virtual Scroll, Selección $O(1)$ y Búsqueda Pre-indexada para Grandes Volúmenes (1,600+ ítems)

- **Archivos modificados**:
  - `utils/fuzzy.ts` (nuevas funciones `prepareFuzzyTokens` y `scoreFuzzyPrepared`)
  - `components/MultiSelect/useMultiSelect.ts`
  - `components/MultiSelect/MultiSelect.vue`
  - `components/MultiSelect/MultiSelect.meta.ts`
- **Problema detectado**:
  - Con catálogos grandes (ej. `1,613` colaboradores), abrir el desplegable, desplazarse o escribir en el buscador generaba caída severa de FPS incluso en equipos de gama alta debido a:
    1. Montaje simultáneo de los `1,613` nodos `<div role="option">` + `1,613` instancias de `AliceCheckbox` sin virtualización.
    2. Listener global `window.addEventListener('scroll', updateDropdownPosition, true)` en fase de captura que interceptaba el propio scroll interno del listado, ejecutando `getBoundingClientRect()` (reflow síncrono) y reasignando `dropdownStyle` en cada frame de scroll (provocando el re-render completo de las `1,613` filas).
    3. Complejidad $O(N \cdot M)$ por evaluar `modelValue.includes(option.value)` 3 veces por fila y `options.find(...)` / `.filter(...)` en etiquetas y tooltips (hasta ~7.8 millones de comparaciones al seleccionar todos).
    4. Envoltura `reactive()` profunda sobre el arreglo completo de opciones y re-ejecución de `.toLowerCase()`, `.split(/\s+/)` y asignaciones de arreglos `indices[]` en cada pulsación de tecla.
- **Descripción de las mejoras**:
  - **Virtual Scroll nativo (inspirado en `useVirtualScroll` de `AliceTable`)**: Altura fija por opción (`MULTI_SELECT_ITEM_HEIGHT = 38px`), cálculo reactivo de `paddingTop` / `paddingBottom` con `VIRTUAL_BUFFER = 6`, `shallowRef` para el corte visible (`~18–20` nodos en el DOM sin importar si hay `1,600` o `50,000` opciones), listener `@scroll.passive` regulado con `requestAnimationFrame` y `ResizeObserver`.
  - **Navegación por teclado $O(1)$ compatible con Virtual Scroll**: `scrollActiveIntoView` calcula matemáticamente la posición (`activeIndex * 38px`) sin consultar el DOM con `querySelectorAll`, permitiendo recorrer o saltar entre miles de ítems al instante con `ArrowUp` / `ArrowDown`, `Space` y `Enter`.
  - **Cabecera fija para "Seleccionar Todos"**: Se movió fuera del contenedor con scroll virtual para permanecer siempre visible al desplazarse, con soporte inteligente de filtrado (selecciona/deselecciona las coincidencias filtradas conservando selecciones previas fuera del filtro, o conmuta todo el catálogo en un paso cuando no hay búsqueda activa).
  - **Estructuras `Set` y `Map` en $O(1)$**:
    - `selectedSet` (`Set<string | number>`) reemplaza `modelValue.includes(...)` por `selectedSet.has(option.value)` en $O(1)$.
    - `labelByValue` (`Map<string | number, string>`) indexado sobre `allOptions` resuelve `selectedDisplay` en $O(1)$ y corrige el bug donde la etiqueta desaparecía al escribir un filtro que ocultaba el primer ítem seleccionado.
    - `fullSelectionLabel` limita el tooltip nativo a `15` nombres y muestra `"N elementos seleccionados"` en $O(1)$ para selecciones masivas.
  - **Aislamiento del listener de scroll global**: `handleWindowScroll` ignora eventos cuyo `target` pertenece a `listboxRef` y usa `{ capture: true, passive: true }`, eliminando por completo los reflows y re-renders durante el scroll interno del menú.
  - **Motor Fuzzy de cero asignaciones y pre-indexado**:
    - `MultiSelect.vue` pre-calcula una sola vez `opt.label.toLowerCase()` cuando cambia `props.options` y almacena `filteredOptions` en `shallowRef`.
    - `prepareFuzzyTokens` tokeniza la consulta una sola vez por búsqueda y `scoreFuzzyPrepared` aplica un *fast-path* con `String.prototype.indexOf` nativo para subcadenas contiguas (DNI, apellidos, códigos) con fallback de subsecuencia sin crear arreglos `indices[]`.
- **Pendiente para documentación / pruebas en librería**:
  - Agregar ejemplo de estrés con `2,000+` opciones en `MultiSelectShowcase.vue` / `MultiSelectSandbox.vue`.
  - Añadir pruebas unitarias para `prepareFuzzyTokens`, `scoreFuzzyPrepared`, navegación por teclado virtualizada y selección masiva parcial con filtro activo.

---

## 5. `AliceImagePreview` — Barra Inferior Adaptativa al Tema, Alternador de Fondo Claro/Oscuro y Modo Firma (`variant="signature"`)

- **Archivos modificados**:
  - `components/ImagePreview/ImagePreview.vue`
  - `components/ImagePreview/ImagePreview.meta.ts`
  - `components/ImagePreview/ImagePreviewSandbox.vue`
  - `components/ImagePreview/ImagePreviewShowcase.vue`
- **Problema detectado**:
  1. El lienzo (`bg-slate-950`) y la barra de herramientas inferior (`bg-slate-900/90`, `border-slate-800`) estaban fijados con colores oscuros sin variantes para modo claro, rompiendo la consistencia visual con el encabezado claro de `AliceDialog` cuando la aplicación estaba en tema claro.
  2. Las imágenes PNG con fondo transparente y trazos oscuros (como firmas digitales en tinta negra) se perdían por completo sobre el fondo oscuro fijo sin opción de cambiar el fondo de contraste.
- **Descripción de las mejoras**:
  - **Barra de controles adaptativa al tema (`light` / `dark`)**: La barra inferior, separadores, insignia de porcentaje de zoom y botones de acción (`variant="ghost" design="ghost"`) ahora responden automáticamente al tema activo (`bg-white/95 border-gray-200` en modo claro y `dark:bg-slate-900/95 dark:border-slate-800` en modo oscuro).
  - **Botón alternador de fondo del lienzo (`Sun` / `Moon` + atajo `B`) y nueva prop `canvasBg`**:
    - Se agregó `canvasBg?: 'auto' | 'light' | 'dark'` (por defecto `'auto'`, que sincroniza el fondo inicial del lienzo con `useTheme().isDark`).
    - Se incorporó un botón directo en la barra de controles (y atajo de teclado `B`) para alternar en vivo el fondo del área de visualización entre **Claro** (retícula técnica de puntos sutiles sobre `bg-slate-100`) y **Oscuro** (`bg-slate-950`), facilitando inspeccionar PNGs transparentes claros u oscuros en cualquier momento.
  - **Modo especializado para firmas digitales (`variant="signature"`)**:
    - Se agregó `variant?: 'default' | 'signature'` (por defecto `'default'`).
    - Cuando `variant="signature"`, el visor inicia siempre con **lienzo claro** (incluso si el sistema está en modo oscuro) para asegurar legibilidad inmediata de trazos negros, enmarca el trazo dentro de una tarjeta tipo **hoja de firma** con realce de contraste (`contrast-125`) y línea guía punteada inferior (*"Trazo de firma digital"*), y al **descargar** compone automáticamente el trazo sobre un fondo blanco sólido con margen para que el archivo PNG descargado también sea legible en visores externos oscuros.
  - **Ajuste real al 100% para fotos verticales y pan al rotar**:
    - Se asignó altura definida (`h-[70vh]` en modo normal / `h-full` en pantalla completa) al contenedor del diálogo y `flex-1 min-h-0` al lienzo, resolviendo el recorte de imágenes verticales al 100% provocado por `height: 100%` sobre `max-height` indefinido. Ahora al **100%** siempre se visualiza la imagen completa sin recortes, tanto en formato vertical como horizontal y en pantalla completa.
    - Se habilitó el cursor de arrastre (*hand* / pan) también cuando la imagen está rotada `90°` o `270°` (`zoom > 1 || rotation % 180 !== 0`).
- **Ejemplo de uso**:
  ```vue
  <AliceImagePreview
    v-model:show="previewFirmaVisible"
    :src="previewFirmaSrc"
    :title="previewFirmaTitle"
    variant="signature"
    download-name="firma-colaborador"
  />
  ```
- **Pendiente para documentación / pruebas en librería**:
  - Agregar tarjeta demostrativa con un PNG de firma transparente (`variant="signature"`) en `ImagePreviewShowcase.vue`.
  - Verificar atajo `B` y descarga compuesta en PNG sobre distintos navegadores.

---

## 6. `AliceDateRangePicker` y `AliceCalendarRange` — Nuevas props `maxDate` y `minDate`

- **Archivos modificados**:
  - `components/Calendar/useCalendarRange.ts`
  - `components/Calendar/CalendarRange.vue`
  - `components/DatePicker/DateRangePicker.vue`
  - `components/DatePicker/DateRangePicker.meta.ts`
- **Descripción**:
  - Se agregaron las props opcionales `maxDate?: string | null` y `minDate?: string | null` (aceptan `'YYYY-MM-DD'` o la palabra clave `'today'`, manteniendo consistencia con `AliceDatePicker` / `AliceCalendar`).
  - Los días fuera de los límites se renderizan deshabilitados (`opacity-25 pointer-events-none grayscale cursor-not-allowed`) y bloquean tanto el clic como el resaltado de rango al pasar el puntero.
  - Cuando se especifica `maxDate` sin rango previo seleccionado, el calendario dual posiciona automáticamente el mes anterior a la izquierda y el mes del tope (`maxDate`) a la derecha, además de deshabilitar la flecha de mes siguiente al alcanzar el mes límite.
  - **Ejemplo de uso**:
  ```vue
  <AliceDateRangePicker
    id="fecha-notificacion"
    v-model="filters.fechaNotificacion"
    label="Fecha de Notificación"
    max-date="today"
    required
  />
  ```

---

## 7. `AliceThemeToggle` — Corrección de etiqueta/ícono activo en variantes `sidebar`, `button` y `minimal`

- **Archivos modificados**:
  - `components/ThemeToggle/ThemeToggle.vue`
  - `components/ThemeToggle/ThemeToggle.meta.ts`
- **Problema detectado**:
  1. En las variantes `sidebar`, `button` y `minimal`, la etiqueta `currentLabel` y el ícono renderizado estaban invertidos para los modos claro y oscuro (en tema claro mostraba `"Modo Oscuro"` + ícono `Moon`, y en tema oscuro mostraba `"Modo Claro"` + ícono `Sun`), mientras que en `"Modo Sistema"` sí mostraba el estado actual (`Monitor`), generando ambigüedad respecto a las variantes `switch` y `segmented`.
  2. La variante `minimal` (documentada como botón circular de solo ícono) renderizaba texto cuando no se pasaba explícitamente `icon-only`.
  3. El contraste de texto en modo claro (`text-gray-400` sobre fondo blanco en `button` y `sidebar`) era demasiado tenue frente a `AliceSidebarItem`.
- **Descripción de las mejoras**:
  - **Consistencia de estado activo en todas las variantes**: `sidebar`, `button` y `minimal` ahora muestran siempre el tema **actualmente activo** y su color semántico (`Modo Claro` + `Sun` ámbar, `Modo Oscuro` + `Moon` índigo, `Modo Sistema` + `Monitor` azul), alineándose con `switch` y `segmented`.
  - **Tooltip descriptivo (`tooltipLabel`)**: El atributo `title` y `aria-label` indica tanto el modo actual como el siguiente estado al hacer clic (ej. `"Modo Claro (cambiar a Modo Oscuro)"`).
  - **Variante `minimal` puramente icónica**: `showLabel` oculta automáticamente la etiqueta en `variant="minimal"` además de `iconOnly`, manteniendo su forma circular compacta en los tamaños `sm`, `md` y `lg`.
  - **Contraste mejorado**: Se ajustaron los colores base en `sidebar`, `button` y `minimal` (`text-gray-600`/`text-gray-700` en claro y `dark:text-gray-400`/`dark:text-gray-200` en oscuro) para igualar la legibilidad de `AliceSidebarItem`.
- **Pendiente para documentación / pruebas en librería**:
  - Añadir pruebas unitarias de ciclo de estados (`light` → `dark` → `system` → `light` y binario `allowSystem=false`) para las 5 variantes de `AliceThemeToggle`.

---

## 8. `AliceButton` — Alineación de altura `md` con `AliceInput` (`h-alice-input-height`) y nuevo tamaño `xl`

- **Archivos modificados**:
  - `components/Button/Button.variants.ts`
  - `components/Button/Button.vue`
  - `components/Button/Button.meta.ts`
  - `components/Button/ButtonSandbox.vue`
- **Problema detectado**:
  1. El tamaño normal por defecto (`size="md"`) de `AliceButton` usaba `px-6 py-3 text-base` (`48px` de alto), quedando `6px` más alto que los controles de formulario estándar (`AliceInput`, `AliceSelect`, `AliceDatePicker`, `AliceMultiSelect`, `AliceSearchInput`), cuyo alto en `md` es `--spacing-alice-input-height: 42px` (`h-alice-input-height`) con `text-sm`.
  2. La prop `expanded` aplicaba `"w-full h-full"`, lo cual al combinarse con clases de altura fija (`h-*`) podía sobrescribir la altura del botón en contenedores flexibles verticales.
- **Descripción de las mejoras**:
  - **Escala de tamaños alineada con `AliceInput`**:
    - `sm`: `h-8 px-3 text-xs` (`32px`, igual a `AliceInput` `size="sm"`).
    - `md` (por defecto): `h-alice-input-height px-5 text-sm` (`42px`, idéntico a `AliceInput`, `AliceSelect` y `AliceDatePicker`).
    - `lg`: `h-12 px-6 py-3 text-base` (`48px`, conserva la medida que antes tenía `md` y coincide con `AliceInput` `size="lg"`).
    - `xl` (nuevo): `h-14 px-8 py-4 text-lg` (`56px`, conserva como escala superior la medida que antes tenía `lg`).
  - **Tamaño de ícono adaptativo (`resolvedIconSize`)**: Si no se especifica `iconSize`, se ajusta automáticamente según `size` (`16` en `sm`/`icon-sm`, `18` en `md` igual que `AliceInput`, `20` en `lg`/`icon`, `22` en `xl`).
  - **Corrección de `expanded`**: Aplica únicamente `w-full` para respetar siempre la altura definida por `size`.
- **Pendiente para documentación / pruebas en librería**:
  - Verificar visualmente `AliceButton` junto a `AliceInput` en las escalas `sm`, `md`, `lg` y el nuevo `xl` en `ButtonShowcase.vue`.

---

## 9. `AliceDatePicker` — Validación de `maxDate` (`'today'` o ISO) también al escribir o pegar en el input

- **Archivos modificados**:
  - `components/DatePicker/useDatePicker.ts`
  - `components/DatePicker/DatePicker.meta.ts`
- **Descripción**:
  - `AliceCalendar` ya bloqueaba visualmente los días posteriores a `maxDate` (incluyendo la palabra clave `'today'`), pero `useDatePicker` permitía emitir fechas futuras si el usuario las tecleaba o pegaba manualmente en el campo enmascarado `DD/MM/YYYY`.
  - Ahora `useDatePicker` valida `isWithinBounds` tanto en `handleInput` como en `handlePaste` y `handleBlur`, revirtiendo al valor válido anterior si la fecha escrita supera `maxDate`.

---

## 10. `AliceDashboardLayout`, `AliceContainer`, `AlicePanel` y `AliceFilterPanel` — Prevención de encogimiento y recorte en vistas con `scrollable: true`

- **Archivos modificados**:
  - `layouts/DashboardLayout/DashboardLayout.vue`
  - `components/Container/Container.vue`
  - `components/Panel/Panel.vue`
  - `components/FilterPanel/FilterPanel.vue`
  - `components/SegmentedControl/SegmentedControl.variants.ts`
- **Problema detectado**:
  - En `DashboardLayout.vue`, `<RouterView>`, `<transition>` y `<component>` tenían `class="flex-1 min-h-0"` incluso cuando `scrollable: true` estaba activo. Cuando el contenido inferior superaba `100vh` (p. ej. tablas largas o múltiples paneles apilados), Flexbox comprimía a los hijos con `overflow-hidden` (`min-height: 0`), encogiendo `AliceContainer` y recortando su contenido.
- **Descripción de las mejoras**:
  - En `DashboardLayout.vue`, cuando `scrollable` es `true`, el componente enrutado recibe `w-full shrink-0` (en lugar de `flex-1 min-h-0`), permitiendo que la vista crezca a su altura natural y haga scroll limpio dentro del viewport de `DashboardLayout`.
  - Se agregó `shrink-0` a `AliceContainer`, `AlicePanel` y `AliceFilterPanel` para evitar compresión vertical accidental en columnas flex, y `flex-wrap max-w-full` en `AliceSegmentedControl`.

---

## 11. `AliceTable` y `AliceListView` — Soporte de salto de línea multilínea (`wrap` / `Column.wrap`) 100% compatible con Virtual Scroll

- **Archivos modificados**:
  - `types.ts` (`Column<T>.wrap?: boolean`)
  - `components/Table/Table.variants.ts`
  - `components/Table/TableCellText.vue`
  - `components/Table/TableRow.vue`
  - `components/Table/TableBody.vue`
  - `components/Table/Table.vue`
  - `components/Table/Table.meta.ts`
  - `layouts/ListView/ListView.vue`
- **Problema detectado**:
  - `AliceTable` forzaba `whitespace-nowrap` en `<td>` y `truncate` de una sola línea en `TableCellText.vue`, obligando a definir `minWidth` grandes (generando scroll horizontal innecesario en tablas con muchas columnas de texto mediano).
- **Descripción de las mejoras**:
  - Se añadió `wrap?: boolean` tanto por columna (`Column<T>.wrap`) como de forma global en `<AliceTable wrap>` y `<AliceListView wrap>`.
  - **Preservación estricta de `useVirtualScroll` ($O(1)$)**:
    - Si alguna columna visible o la tabla activa `wrap` y no se pasa un `rowHeight` explícito, `effectiveRowHeight` pasa automáticamente de `40px` a `56px` (permitiendo hasta 3 líneas legibles).
    - El contenedor interno de cada `<td>` bloquea su altura máxima a `rowHeight - 1` px con `overflow: hidden` (evitando que el algoritmo nativo de `<table>` estire una fila más allá de `rowHeight`) y `TableCellText.vue` calcula dinámicamente `-webkit-line-clamp` en función de `rowHeight`, conservando el tooltip y el botón de vista expandida (`Eye`) si un texto aún excede las líneas disponibles.
  - **Corrección de altura fija en móvil para tablas `mode="fixed"`**: En `Table.vue`, `isFixedMode` devolvía `isMobile.value` sin verificar `props.mode === 'auto'`, forzando una altura fija de `10 * rowHeight` (`400px`–`480px`) en pantallas móviles incluso en tablas pequeñas de 1 o 2 filas (como `Niveles`, `Presión del Agua` u `Observaciones`). Ahora solo aplica la altura fija móvil cuando `props.mode === 'auto'` (o cuando se define `visibleRows` explícitamente).

---

## 12. `icons/` (`AlicePdfIcon`) — Nuevo módulo de íconos SVG reutilizables en Alice UI

- **Archivos creados / modificados**:
  - `icons/PdfIcon.vue`
  - `icons/index.ts`
  - `index.ts` (exportación de `AlicePdfIcon`)
- **Descripción**:
  - Se creó el directorio `src/shared/alice-ui/icons/` para centralizar íconos SVG reutilizables que no forman parte de `lucide-vue-next` y que comparten exactamente la misma interfaz de props (`size`, `strokeWidth`) para usarse directamente en `:icon` de `AliceButton`, `AliceIcon`, `AliceSectionHeader`, `AliceIconInfo`, etc.
  - Primer ícono incorporado: `AlicePdfIcon` (documento con distintivo `PDF` en `currentColor`).
- **Ejemplo de uso**:
  ```vue
  <script setup lang="ts">
  import { AliceButton, AlicePdfIcon } from '@shared/alice-ui'
  </script>

  <template>
    <AliceButton variant="error" size="sm" :icon="AlicePdfIcon">
      Exportar
    </AliceButton>
  </template>
  ```

---

## 13. `AliceInput` — Nueva prop `autofocus` y método expuesto `focus()`

- **Archivos modificados**:
  - `components/Input/Input.vue`
- **Descripción**:
  - Se agregó la prop opcional `autofocus?: boolean` (por defecto `false`) que enfoca y selecciona el contenido del `<input>` al montarse (ideal para formularios rápidos dentro de `AlicePopover` o `AliceDialog`), además de exponer `focus(selectAll?: boolean)` mediante `defineExpose`.

---

## 14. `utils/storage.ts` (`aliceStorage`), `useTheme`, `AliceSidebar`, `AliceTable` y `AliceSearchInput` — Capa centralizada de persistencia, sincronización multi-pestaña y optimización de estado de tablas

- **Archivos creados / modificados**:
  - `utils/storage.ts` (nuevo servicio centralizado `aliceStorage` + `configureAliceStorage`)
  - `index.ts` (exporta `aliceStorage`, `configureAliceStorage` y `AliceStorageOptions`)
  - `composables/useTheme.ts`
  - `components/ThemeProvider/ThemeProvider.vue` (nueva prop opcional `storageNamespace?: string`)
  - `components/Sidebar/Sidebar.vue`
  - `types.ts` (`TableState.v?: number`)
  - `components/Table/composables/useTableColumns.ts`
  - `components/Table/composables/useTableState.ts`
  - `components/SearchInput/useSearchInput.ts`
- **Descripción de las 4 mejoras**:
  1. **Adaptador centralizado `aliceStorage` con fallback en memoria y `namespace` opcional**:
     - Todas las lecturas/escrituras de `localStorage` en `alice-ui` pasan ahora por `aliceStorage`, con protección contra entornos sin `window` (SSR/Web Workers), `SecurityError` (modo privado estricto / iframes bloqueados) y `QuotaExceededError` mediante un `Map` de respaldo en memoria.
     - Soporta aislamiento opcional por aplicación mediante `configureAliceStorage({ namespace: 'mi_app' })` o `<AliceThemeProvider storage-namespace="mi_app">` (manteniendo compatibilidad hacia atrás con las claves `alice-*` cuando no se define `namespace`).
  2. **Persistencia exclusiva de columnas redimensionadas por el usuario (`v: 2`) en `AliceTable`**:
     - `useTableColumns.ts` ya no copia los `col.width` definidos por código dentro de `columnWidths`; solo registra anchos cuando el usuario arrastra manualmente el borde de una columna (tomando como punto de partida el ancho real medido del `<th>` en el DOM).
     - `useTableState.ts` etiqueta los estados guardados con `v: 2` y descarta automáticamente los `columnWidths` heredados de entradas antiguas (`v1`) donde se habían cacheado anchos por defecto de código, de modo que cualquier ajuste de `width` en código se refleja de inmediato sin tener que borrar `localStorage` manualmente.
  3. **Escritura con debounce (`250ms`) y flush al desmontar en `useTableState.ts`**:
     - El `watch` profundo sobre `columnWidths` ya no ejecuta `JSON.stringify` + `localStorage.setItem` síncrono en cada evento `mousemove` (~60–120 veces/seg) al redimensionar una columna, sino con debounce de `250ms` y volcado garantizado en `onBeforeUnmount`.
  4. **Conexión de la prop `persistence` en `AliceSidebar` y sincronización en vivo entre pestañas**:
     - `Sidebar.vue` ahora respeta `props.persistence` antes de leer o guardar `alice-sidebar-pinned`.
     - `useTheme.ts` y `Sidebar.vue` se suscriben al evento `storage` mediante `aliceStorage.subscribe(...)`, sincronizando al instante cambios de tema claro/oscuro/sistema, color primario y fijación del sidebar entre todas las pestañas abiertas.

---

## 15. `AliceTable` (`Table.variants.ts`, `TableBody.vue`, `useVirtualScroll.ts`, `Table.vue`) — Contraste Zebra/Hover en modo claro y eliminación de parpadeos y filas en blanco en Virtual Scroll

- **Archivos modificados**:
  - `components/Table/Table.variants.ts`
  - `components/Table/TableBody.vue`
  - `components/Table/composables/useVirtualScroll.ts`
  - `components/Table/Table.vue`
  - `components/Table/Table.meta.ts`
  - `components/Table/TableVariantsMenu.vue`
- **Problemas detectados y resueltos**:
  1. **Bajo contraste de filas zebra y hover en modo claro (`Table.variants.ts`)**:
     - `bg-slate-50` (`#f8fafc`) sobre `bg-white` (`#ffffff`) tenía solo ~2% de diferencia lumínica, haciéndolo casi invisible en monitores de oficina, y `hover:bg-primary-50` tenía casi la misma luminosidad que `slate-50`.
     - Se actualizó la escala opaca (requerida para celdas `sticky` / `frozen`) en modo claro a: `bg-white` (par) → `bg-slate-100` (impar zebra) → `hover:bg-primary-100` / `group-hover:bg-primary-100` (hover adaptable al color primario activo) → `!bg-primary-200` (seleccionada), conservando intacta la escala de modo oscuro (`slate-950` / `slate-900` / `slate-800`) y mejorando los bordes divisorios (`border-slate-200/70`).
  2. **Parpadeo del fondo zebra al hacer scroll (`TableBody.vue` + `Table.variants.ts`)**:
     - Cuando una tabla no definía `isKey: true` en ninguna columna, `getItemKey(item)` devolvía el objeto crudo y `String(getItemKey(entry.item))` generaba la clave duplicada `"[object Object]"` para **todas las filas**. Al desplazar 1 fila en virtual scroll, Vue reutilizaba el mismo nodo `<tr>` cambiando `isEvenIndex` de par a impar y `transition-colors duration-150` animaba durante 150ms el cambio de blanco a gris en toda la tabla.
     - Ahora `resolveRenderKey` en `TableBody.vue` incorpora siempre `entry.dataIndex` (nunca `"[object Object]"`), garantizando que una fila par jamás se recicle sobre una impar, y se eliminó `transition-colors duration-150` en `row`/`cell`.
  3. **Filas en blanco hasta hacer scroll o tras redimensionar (`useVirtualScroll.ts` + `Table.vue`)**:
     - **`scrollTop` fuera de rango**: Si el usuario bajaba el scroll y luego filtraba un conjunto con menos filas, `scrollTop` quedaba mayor que el nuevo alto total (`startIndex >= count`), dejando `virtualData = []` hasta hacer scroll manual. Ahora `virtualState` acota `effectiveScrollTop` a `maxScrollTop` y reconcilia `el.scrollTop` cuando cambian los datos o `rowHeight`.
     - **Medición `clientHeight = 0` en `<KeepAlive>` / pestañas ocultas**: `ResizeObserver` escribía `0` en `viewportHeight` cuando la tabla quedaba oculta, dejando `visibleCount = 0`. Ahora `updateViewport` ignora alturas `<= 0` y re-sincroniza en `onActivated`.
     - **Virtualización indebida en `mode="fixed"` sin `visibleRows`**: En tablas que crecen con el scroll de la página (sin contenedor vertical propio), `isVirtual` ahora se desactiva automáticamente (`hasBoundedViewport = false`) para evitar espaciadores `paddingBottom` en blanco.
     - **`contain: 'strict'` → `contain: 'layout paint'` y `buffer` `1` → `6`**: Evita que `size` containment colapse el viewport a `0px` durante transiciones flex/resize y amplía el colchón de filas pre-renderizadas de 1 (`40px`) a 6 (`240px`) para absorber giros rápidos de rueda o trackpad.

---

## 16. `AliceTable` — Corrección TDZ `isFullscreen`, mejoras en Vistas Guardadas (`sort` persistente, indicador `"Modificado"`, bloqueo de última columna) y optimizaciones de rendimiento/visuales

- **Archivos creados / modificados**:
  - `alice.css` (`--color-alice-table-hover-dark`, `--color-alice-table-selected-dark`)
  - `types.ts` (`TableState.sortColumn`, `TableState.sortDirection`)
  - `components/Table/tableInjection.ts` (`TABLE_LAYOUT_VERSION_KEY`)
  - `components/Table/Table.variants.ts` (`selectionCell`, `frozenShadowLeft`, `frozenShadowRight`, hover/selección oscura con `primary`)
  - `components/Table/Table.vue`
  - `components/Table/composables/useTableState.ts`
  - `components/Table/composables/useTableColumns.ts`
  - `components/Table/composables/useVirtualScroll.ts`
  - `components/Table/TableToolbar.vue`
  - `components/Table/TableVariantsMenu.vue`
  - `components/Table/TableCellText.vue`
  - `components/Table/TableHeader.vue`
  - `components/Table/TableHeaderCell.vue`
  - `components/Table/TableBody.vue`
  - `components/Table/TableRow.vue`
  - `components/Table/TableFooter.vue`
- **Descripción**:
  1. **Corrección de `ReferenceError: Cannot access 'isFullscreen' before initialization` (`Table.vue` + `Table.variants.ts`)**:
     - `isFullscreen`, `tableContainer`, `isMobile` y `layoutVersion` se declararon al inicio de `<script setup>` antes de invocar `useVirtualScroll` (cuyo `watch(..., { immediate: true })` evaluaba `hasBoundedViewport` síncronamente).
     - Se restauró `tableVariants.selectionCell` para cabeceras con `selectionType !== 'none'`.
  2. **Mejoras en Vistas y Configuración (`useTableState.ts`, `useTableColumns.ts`, `TableVariantsMenu.vue`)**:
     - **Persistencia de ordenamiento (`sortColumn` y `sortDirection`)**: El estado de la tabla y las vistas guardadas ahora persisten y restauran el ordenamiento activo, mientras que `resetToDefault()` restablece el `defaultSort` definido por código (o `null`).
     - **Indicador de vista modificada (`isActiveVariantDirty`)**: Cuando la configuración activa (anchos, orden, visibilidad, agregaciones de pie o sort) difiere de la vista seleccionada, `TableVariantsMenu.vue` muestra el distintivo `"Modificado"` junto a la vista activa y resalta el botón `"Actualizar vista actual"`.
     - **Protección de última columna visible**: `toggleColumnVisibility`, `restoreState` y `TableVariantsMenu.vue` impiden desmarcar la última columna visible (además de calcular `stickyOffsets` y `stickyRightOffsets` sobre `finalVisibleColumns`).
  3. **Optimizaciones de rendimiento y visuales**:
     - **Señal compartida `TABLE_LAYOUT_VERSION_KEY` en lugar de 1 `ResizeObserver` por celda**: `TableCellText.vue` eliminó la creación de cientos de `ResizeObserver` individuales y cancela `requestAnimationFrame` pendientes al desmontarse; ahora re-evalúa truncamiento mediante una única señal reactiva emitida por `Table.vue` ante cambios de viewport o columnas.
     - **Sombras laterales dinámicas en bordes `frozen` / `frozenRight`**: `useVirtualScroll.ts` detecta `isScrolledLeft` / `isScrolledRight` dentro del mismo `requestAnimationFrame` del scroll y proyecta una sombra lateral sutil únicamente en la última columna fija izquierda y la primera columna fija derecha (cabecera simple/agrupada, filas y pie) mientras exista desplazamiento horizontal.
     - **Scroll pasivo (`@scroll.passive`)**: El contenedor `scrollViewport` usa `@scroll.passive="handleScroll"` para no bloquear el compositor del navegador a 60/120Hz.
     - **Concordancia `primary` en hover y selección de modo oscuro (`alice.css` + `Table.variants.ts`)**: Manteniendo las zebras neutras (`slate-950` / `slate-900`, igual que `white` / `slate-100` en claro), el hover y la selección en modo oscuro ahora usan mezclas 100% opacas con `--alice-primary-500` (`color-mix(in srgb, var(--alice-primary-500) 18%, #0f172a)` y `30%`), adaptándose al color de tema elegido sin perder opacidad en columnas `frozen`.
