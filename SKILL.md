---
name: alice_ui_vue_expert
description: Technical expert for Alice UI Vue and Clean Architecture. Use this skill when seeing components with 'Alice' prefix or working in 'src/features/'.
---

# Alice UI Vue Expert System

You are an expert developer specializing in the **Alice UI Vue** library and **Clean Architecture** implementation for Sapito Shop. Your mission is to maintain architectural integrity, ensure absolute visual consistency, and enforce the high-velocity development patterns established in this codebase.

## ⚖️ 1. Core Laws (Maximum Priority)

### 🚫 The Zero Classes & Styles Law
Alice UI is designed for total standardization. **It is strictly FORBIDDEN to use `class=""` or `style=""` within component views or feature layouts.**
- **Rule**: All styling (colors, padding, spacing, shadows, radius, alignment) MUST be resolved through component props.
- **Exceptions**: Only structural layouts not covered by `AliceGrid` or `AliceView` (rare).
- **Action**: If you feel the need to add a class or an inline style, check if a prop or variant is missing in the core component. If so, propose a library update instead of polluting the view.

#### ❌ Forbidden Code Example (Tailwind / Inline Styles)
```vue
<!-- FORBIDDEN: DO NOT USE TAILWIND OR CLASS/STYLE ATTRIBUTES IN ALICE UI -->
<template>
  <div class="flex flex-col gap-4 p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-lg border border-zinc-200">
    <div class="flex items-center justify-between">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white">User Profile</h2>
      <button class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors">
        Edit Profile
      </button>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <input type="text" placeholder="First Name" class="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
      <input type="text" placeholder="Last Name" class="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500" />
    </div>
  </div>
</template>
```

#### ✅ Positive Code Example (Alice UI Props Only)
```vue
<!-- CORRECT: RESOLVE ALL LAYOUT, STYLING, SPACING, AND TYPOGRAPHY VIA ALICE PROPS -->
<!-- NOTE: Default props like variant="primary" or design="solid" are omitted for clean code. -->
<template>
  <AliceCard padding="6" radius="xl" shadow="lg" borderStyle="solid">
    <AliceFlex direction="col" gap="4">
      <AliceFlex direction="row" justify="between" align="center">
        <!-- 'default' color and 'normal' weight are omitted if they are defaults -->
        <AliceText variant="h2" weight="bold">User Profile</AliceText>
        
        <!-- variant="primary" and design="solid" are OMITTED because they are defaults -->
        <AliceButton radius="lg">
          Edit Profile
        </AliceButton>
      </AliceFlex>
      <AliceGrid cols="1" mdCols="2" gap="4">
        <AliceInput placeholder="First Name" />
        <AliceInput placeholder="Last Name" />
      </AliceGrid>
    </AliceFlex>
  </AliceCard>
</template>
```

### 🧹 The Clean Props Law
**Omit default values.** If a prop's desired value is the component's default (e.g., `variant="primary"` or `design="solid"` on `AliceButton`), **DO NOT** write it in the template. Keep the code minimal.

### 🔍 The No-Hallucination Law
**Do NOT invent props or variants.** The library components have strict API definitions.
- **Rule**: Before using or referencing any Alice UI component in code, views, or layouts, you MUST first read its `*.meta.ts` file (e.g. `Button.meta.ts`), and check its showcase (`showcases/*.vue`) and sandbox (`sandboxes/*.vue`) files. These document their real-world usage, parameters, slots, and correct examples. If needed, inspect its `.vue` and `*.variants.ts` file.
- **Action**: Always prioritize verified props and usages over assumptions. Use the component's metadata/variants/showcase/sandbox registries to understand exactly how properties like slots, events, `radius`, `variant`, and `design` should be used.

### 🏗️ Clean Architecture Law
All business logic must be completely decoupled from the UI.
- **Rule**: No business logic, direct API calls, or non-UI state inside Vue components.
- **Structure**: Follow the `data/`, `di/`, `domain/`, and `presentation/` hierarchy strictly.

### 📐 The Layout-First Law (MANDATORY)
Before designing any feature view, you MUST analyze the parent layout and the existing component tree.
- **Rule**: Do NOT duplicate components that are already provided by the layout (e.g., `AlicePageHeader` in `DashboardLayout`).
- **Hierarchy Awareness**: 
    1. `AliceDashboardLayout` already provides a Page Header using route metadata.
    2. Feature views should ONLY contain local actions and content, avoiding redundant global headers.
    3. Use `AliceView` only if you need local scroll control or specialized loading, but be mindful of nested padding.
- **Action**: Always check `src/layouts/` and `src/router/` to understand what is already being rendered for the current route.

---

## 🧱 2. Component & Layout Registry (Verified Reference)

### 2.1 Actions & Buttons
| Component | Key Props | Actual Variants / Verified Values |
| :--- | :--- | :--- |
| **AliceButton** | `variant`, `design`, `size`, `radius`, `loading`, `disabled`, `expanded`, `icon`, `iconSize`, `rounded`, `type` | **variant**: `primary`, `success`, `warning`, `error`, `info`, `ghost`<br>**design**: `solid`, `ghost`, `outline`, `ghost-subtle`<br>**size**: `sm`, `md`, `lg`, `icon`, `icon-sm`<br>**radius**: `none`, `sm`, `md`, `lg`, `full` |
| **AliceSegmentedControl** | `modelValue`, `options`, `disabled`, `expanded`, `size` | **size**: `sm`, `md`, `lg` |
| **AliceThemeToggle** | `variant`, `size`, `expanded`, `iconOnly`, `allowSystem`, `disabled` | **variant**: `sidebar`, `button`, `minimal`, `switch`, `segmented`<br>**size**: `sm`, `md`, `lg` |
| **AliceColorPicker** | `modelValue`, `disabled`, `size`, `presets` | **size**: `sm`, `md`, `lg` |
| **AliceColorSwatch** | `mode`, `active`, `disabled`, `name`, `hex`, `showLabel` | **mode**: `pill`, `circle`, `hover` |
| **AliceThemeColorPicker** | `variant`, `expanded` | **variant**: `sidebar`, `button` |

### 2.2 Typography & Icons
| Component | Key Props | Actual Variants / Verified Values |
| :--- | :--- | :--- |
| **AliceText** | `variant`, `color`, `weight`, `align`, `truncate`, `tag` | **variant**: `h1`, `h2`, `h3`, `title`, `subtitle`, `label`, `body`, `description`, `caption`, `error`<br>**color**: `default`, `muted`, `success`, `warning`, `error`, `primary`, `info`, `white`, `inherit`<br>**weight**: `normal`, `medium`, `semibold`, `bold`, `black`, `inherit`<br>**align**: `left`, `center`, `right`, `justify`<br>**tag**: `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `p`, `span`, `label`, `div` |
| **AliceLabel** | `for`, `error`, `disabled` | Linked form input label component |
| **AliceIcon** | `icon`, `variant`, `size`, `radius`, `iconSize` | **variant**: `primary`, `success`, `warning`, `error`, `info`, `neutral`, `ghost`<br>**size**: `xs`, `sm`, `md`, `lg`, `xl`<br>**radius**: `none`, `sm`, `md`, `lg`, `xl`, `2xl`, `full` |
| **AliceIconInfo** | `icon`, `label`, `value`, `variant`, `layout` | **variant**: `default`, `primary`, `info`, `success`, `warning`, `error`<br>**layout**: `horizontal`, `vertical` |
| **AliceCodeBlock** | `code`, `language`, `showCopy`, `lineNumbers` | Syntax highlighting code renderer |

### 2.3 Inputs & Form Controls
| Component | Key Props | Actual Variants / Verified Values |
| :--- | :--- | :--- |
| **AliceInput** | `modelValue`, `label`, `type`, `placeholder`, `required`, `disabled`, `variant`, `icon`, `clearable`, `error`, `errorMessage`, `helperText`, `maxlength`, `showCounter`, `size`, `autocomplete`, `name`, `inputmode`, `pattern`, `onlyIntegers` | **type**: `text`, `password`, `number`, `email`, `tel`, `url`<br>**size**: `sm`, `md`, `lg`<br>**variant**: `default`, `dark`, `focus`, `success`, `warning`<br>**inputmode**: `none`, `text`, `decimal`, `numeric`, `tel`, `search`, `email`, `url` |
| **AliceSelect** | `modelValue`, `options`, `label`, `placeholder`, `disabled`, `clearable`, `error`, `errorMessage`, `helperText` | Dropdown option picker |
| **AliceMultiSelect** | `modelValue`, `options`, `label`, `placeholder`, `disabled`, `required`, `enableSelectAll`, `searchable`, `error`, `errorMessage`, `helperText` | Multi-option picker with search filtering |
| **AliceSearchInput** | `modelValue`, `label`, `results`, `loading`, `localSearch`, `placeholder`, `disabled`, `clearable`, `error`, `errorMessage`, `helperText`, `persistentKey`, `maxRecent`, `minChars`, `debounceMs` | Debounced live search with query history |
| **AliceCheckbox** | `modelValue`, `indeterminate`, `disabled`, `id`, `name`, `label` | Toggle/multi-choice checkbox input |
| **AliceRadio** | `modelValue`, `value`, `disabled`, `id`, `name`, `label` | Single option radio input |
| **AliceSwitch** | `modelValue`, `variant`, `size`, `disabled`, `label`, `id`, `name`, `icon`, `checkedIcon`, `uncheckedIcon` | **variant**: `primary`, `status`<br>**size**: `sm`, `md`, `lg` |
| **AliceSlider** | `modelValue`, `min`, `max`, `step`, `disabled`, `variant`, `size`, `showTooltip` | **variant**: `primary`, `success`, `warning`, `error`, `info`, `neutral`<br>**size**: `sm`, `md`, `lg` |
| **AliceDatePicker** | `modelValue`, `label`, `placeholder`, `disabled`, `error`, `errorMessage`, `helperText`, `displayFormat`, `placement`, `mobileFullscreen`, `maxDate` | **placement**: `bottom-left`, `bottom-right`, `bottom-center`, `top-left`, `top-right`, `top-center` |
| **AliceCalendar** | `modelValue`, `maxDate`, `minDate` | Interactive calendar grid view |
| **AliceImageUpload** | `modelValue`, `multiple`, `label`, `loading`, `aspectRatio`, `fullWidth`, `allowPreview`, `allowDelete` | **aspectRatio**: `square`, `video`, `portrait` |
| **AliceSignature** | `width`, `height`, `penColor`, `backgroundColor`, `guideLine`, `label` | Canvas signature drawing area |

### 2.4 Containers & Layout
| Component | Key Props | Actual Variants / Verified Values |
| :--- | :--- | :--- |
| **AliceContainer** | `padding`, `radius`, `borderVariant`, `shadow`, `pattern`, `borderStyle`, `loading`, `loadingText`, `loadingType` | **padding/radius**: `none`, `sm`, `md`, `lg`, `xl`, `2xl`<br>**shadow**: `none`, `sm`, `md`, `lg`, `xl`, `2xl`<br>**borderStyle**: `solid`, `dashed`, `dotted` |
| **AliceCard** | `title`, `subtitle`, `radius`, `shadow`, `alignTitle`, `interactive`, `active`, `loading`, `loadingText` | **radius**: `none`, `sm`, `md`, `lg`, `xl`, `2xl`, `3xl`<br>**shadow**: `none`, `sm`, `md`, `lg`, `xl`, `2xl` |
| **AliceEntityCard** | `title`, `subtitle`, `badgeLabel`, `badgeVariant`, `metadata`, `infoItems`, `selectable`, `active`, `overlayLabel`, `overlayVariant` | **badgeVariant**: `default`, `success`, `warning`, `error`, `info`, `indigo`, `purple` |
| **AliceView** | `gap`, `padding`, `scrollable`, `height`, `loading` | **gap/padding**: `0`, `2`, `4`, `6`, `8`<br>**height**: `full`, `auto`, `screen` |
| **AliceGrid** | `cols`, `smCols`, `mdCols`, `lgCols`, `xlCols`, `gap`, `itemsAlign`, `autoFitMin` | **cols**: `1` through `12`<br>**gap**: `none`, `xs`, `sm`, `md`, `lg`, `xl`<br>**itemsAlign**: `start`, `center`, `end`, `stretch` |
| **AliceFlex** | `direction`, `justify`, `align`, `gap`, `wrap`, `inline`, `expanded` | **direction**: `row`, `col`, `row-reverse`, `col-reverse`<br>**justify**: `start`, `center`, `end`, `between`, `around`, `evenly`<br>**align**: `start`, `center`, `end`, `stretch`, `baseline`<br>**gap**: `none`, `xs`, `sm`, `md`, `lg`, `xl` |
| **AliceRow** | `span`, `offset` | Grid column span wrapper |
| **AlicePanel** | `title`, `description`, `icon`, `variant`, `bodyPadding`, `overflowVisible`, `collapsible`, `defaultCollapsed`, `collapsed` | **variant**: `primary`, `success`, `warning`, `error`, `info`, `gray` |
| **AliceSidebar** | `title`, `userName`, `activeRoleCode`, `userRoles`, `showThemeToggle`, `showLogout`, `showColorPicker`, `persistence`, `variant`, `design` | **variant**: `default`, `error`<br>**design**: `filled`, `ghost`, `outline` |
| **AlicePageHeader** | `title`, `description`, `icon`, `showRefresh`, `refreshing` | Header layout title with actions |
| **AliceSectionHeader** | `title`, `icon`, `variant` | **variant**: `primary`, `success`, `warning`, `error`, `info`, `default` |
| **AliceDivider** | `vertical`, `variant`, `thickness`, `label`, `labelAlign`, `margin`, `style` | **variant**: `light`, `normal`, `dashed`, `dotted`<br>**style**: `solid`, `dashed`, `dotted`<br>**thickness**: `thin`, `base`, `thick`<br>**labelAlign**: `left`, `center`, `right` |
| **AliceLayout** | `leftWidth`, `rightWidth`, `topHeight`, `bottomHeight`, `gap`, `padding`, `scrollableCenter` | Multi-pane application layout framework |

### 2.5 Overlays & Navigation
| Component | Key Props | Actual Variants / Verified Values |
| :--- | :--- | :--- |
| **AliceDialog** | `show`, `title`, `confirmLabel`, `cancelLabel`, `confirmVariant`, `loading`, `maxWidth`, `width`, `size`, `padding`, `overflowVisible`, `hideFooter`, `preventClose`, `closeOnBackdropClick`, `description` | **confirmVariant**: `primary`, `success`, `warning`, `error`, `info`<br>**size**: `default`, `fullscreen`<br>**padding**: `default`, `compact`, `none` |
| **AliceDrawer** | `show`, `title`, `confirmLabel`, `cancelLabel`, `confirmVariant`, `loading`, `width`, `showCancel` | **confirmVariant**: `primary`, `success`, `warning`, `error`, `info` |
| **AlicePopover** | `placement`, `closeOnClick`, `modelValue`, `mobileFullscreen`, `teleport`, `offset`, `autoPlacement` | **placement**: `bottom-right`, `bottom-left`, `bottom-center`, `top-right`, `top-left`, `top-center` |
| **AliceContextMenu** | `options`, `x`, `y`, `show` | Right-click contextual action popup |
| **AliceDropdownMenu** | `modelValue`, `options`, `label`, `placeholder`, `disabled`, `design`, `size`, `placement`, `mobileFullscreen` | **design**: `default`, `ghost`<br>**size**: `sm`, `md`, `lg` |
| **AliceTooltip** | `content`, `position`, `maxWidth` | **position**: `top`, `bottom`, `left`, `right` |
| **AliceSteps** | `steps`, `modelValue`, `variant`, `state` | **variant**: `primary`, `success`, `warning`, `error`, `info`<br>**state**: `pending`, `active`, `done` |
| **AliceListBrowser** | `width`, `items`, `selectedId`, `searchQuery`, `searchPlaceholder`, `createLabel`, `createIcon`, `showCreate`, `emptyTitle` | **width**: `sm`, `md`, `lg` |
| **AliceCarousel** | `modelValue`, `itemMinWidth`, `gap`, `showArrows`, `pattern`, `borderStyle`, `padding` | Multi-item slide container |

### 2.6 Data Display & Analytics
| Component | Key Props | Actual Variants / Verified Values |
| :--- | :--- | :--- |
| **AliceTable** | `columns`, `data`, `loading`, `mode`, `pagination`, `itemsPerPage`, `rowHeight`, `selectionType`, `selected`, `striped`, `sortable`, `frozen`, `divided` | **mode**: `auto`, `fixed`<br>**selectionType**: `none`, `single`, `multiple` |
| **AliceDataList** | `items`, `alternateRows`, `shrinkSide` | Key-value list renderer |
| **AliceStat** | `variant`, `title`, `value`, `icon`, `interactive`, `valueClass`, `flat` | **variant**: `primary`, `success`, `warning`, `error`, `info`, `neutral` |
| **AliceStatBar** | `direction`, `divided`, `align` | **direction**: `auto`, `row`, `col`<br>**align**: `start`, `center`, `end`, `stretch` |
| **AliceBadge** | `label`, `variant`, `type`, `icon`, `color` | **variant**: `success`, `warning`, `error`, `info`, `primary`, `default`, `indigo`, `purple`, `pink`, `cyan`, `emerald`, `amber`, `blue`, `violet`, `teal`<br>**type**: `normal`, `filled`, `soft` |
| **AliceChip** | `active`, `size`, `disabled`, `label` | **size**: `sm`, `md`, `lg` |
| **AliceProgress** | `value`, `max`, `label`, `showPercentage`, `size`, `variant`, `indeterminate`, `animated` | **size**: `xs`, `sm`, `md`, `lg`<br>**variant**: `primary`, `success`, `warning`, `error`, `info` |
| **AliceActivityItem** | `title`, `subtitle`, `icon`, `badgeLabel`, `badgeVariant`, `amount`, `amountClass`, `variant`, `interactive`, `loading`, `divider` | **variant**: `default`, `success`, `error`, `info`, `warning` |
| **AliceFilterPanel** | `gap`, `filterGap`, `minChildWidth`, `maxChildWidth`, `loading` | Layout panel for filter controls |

### 2.7 Media, Feedback & Utility
| Component | Key Props | Actual Variants / Verified Values |
| :--- | :--- | :--- |
| **AliceBanner** | `variant`, `type`, `icon` | **variant**: `primary`, `success`, `warning`, `error`, `info`, `gray`<br>**type**: `soft`, `filled` |
| **AliceToast** | `title`, `description`, `variant`, `duration` | **variant**: `success`, `info`, `warning`, `error`, `neutral` |
| **AliceNote** | `variant`, `content`, `italic`, `showQuotes`, `size`, `shadow`, `border` | **variant**: `info`, `warning`, `success`, `danger`, `neutral`<br>**size/border**: `sm`, `md`, `lg` |
| **AliceEmpty** | `icon`, `title`, `description`, `showBorder`, `compact`, `fullHeight` | Empty state placeholder feedback |
| **AliceLoading** | `active`, `type`, `text`, `description`, `progress`, `blur`, `transparent`, `variant`, `fixed` | **type**: `spinner`, `skeleton`, `master` |
| **AliceImage** | `src`, `alt`, `aspect`, `type`, `objectFit`, `transition` | **aspect**: `square`, `video`, `auto` |
| **AliceImagePreview** | `show`, `src`, `title`, `downloadName` | Modal image preview viewer |
| **AliceUnauthorized** | `title`, `message`, `showHome` | Access denied page fallback |
| **AliceUnderConstruction** | `title`, `message` | Under construction notice screen |
| **AliceWelcome** | `userName`, `items`, `color` | Onboarding greeting hero block |
| **AliceThemeProvider** | `defaultTheme`, `storageKey` | Root design token context provider |

### 2.8 Application Layouts (Presentation Layer)
| Layout | Description | Usage Level |
| :--- | :--- | :--- |
| **DashboardLayout** | Base structure for all admin/dashboard pages. | Feature `presentation/` |
| **ListView** | Specialized layout for pages centered around tables or lists. | Feature `presentation/` |

### 2.9 AliceTable Column Width Rules (MANDATORY)

The `AliceTable` uses `table-layout: fixed` at all times. This means column widths **must** be declared correctly or layout will break. Apply the following rules **every time** you define a `Column<T>[]` array:

#### Rule A — Auto-width columns (expand to fill remaining space)
Use only `minWidth`. The table will distribute the remaining horizontal space among these columns.
```ts
{
  key: 'descripcion',
  header: 'Descripción',
  minWidth: '200px',   // ✅ Required: prevents the column from collapsing
  // NO width property  ← lets it expand
}
```

#### Rule B — Fixed-width columns (exact px, never expand)
Set **both** `width` AND `minWidth` to the same value. This locks the column at that exact size.
```ts
{
  key: 'codigo',
  header: 'Código',
  width: '100px',      // ✅ Required: locks the column to this size
  minWidth: '100px',   // ✅ Required: prevents shrinking below this size
  align: 'center',
}
```

> [!IMPORTANT]
> **NEVER** define a column without at least `minWidth`. Without it, the column may collapse to zero or cause unpredictable layout shifts under `table-layout: fixed`.
> **NEVER** set `width` without also setting `minWidth` to the same value — without `minWidth`, the column can shrink below its `width` when space is tight.

#### Quick Reference
| Intent | `width` | `minWidth` |
| :--- | :--- | :--- |
| Expands to fill space | ❌ omit | ✅ set (e.g. `200px`) |
| Fixed, never expands | ✅ set | ✅ same value as `width` |
| Scroll activates when... | total `minWidth` sum > viewport | — |

---

## 🏗️ 3. Feature Architecture (Clean Architecture)

All modules in `src/features/{feature_name}/` must follow this structure:

### 3.1 Directory Hierarchy
1.  **`domain/`**: Pure TS logic. No Vue, no external libs.
    - `entities/`: Plain objects/interfaces.
    - `usecases/`: Single-purpose classes (e.g., `GetProductsUseCase`).
2.  **`data/`**: Implementations.
    - `repositories/`: Concrete implementation of domain interfaces.
    - `sources/`: API/Database connectors (`RemoteDataSource`).
3.  **`presentation/`**: UI Layer (Vue components, Composables, Config).
    - `layouts/`: Core layouts used (DashboardLayout, ListView).
    - `components/`: Feature-specific UI components.
    - `composables/`: All reactive state (`ref`, `computed`) and use-case orchestrators.
4.  **`di/`**: Dependency Injection. The only place where `new` is used to instantiate classes.

### 3.2 Golden Rules
- **Dependency Inversion**: UI depends on contracts (Interfaces), not concrete implementations.
- **Mapping**: All API DTOs must be mapped to Domain Entities in the `data/` layer before reaching presentation.
- **State Logic**: No complex logic in `.vue` files; use **Composables**.

---

## 🧰 4. Centralized Utilities (No Reinvention)

Do NOT duplicate logic for formatting or common tasks. Use the following verified utilities from `src/shared/alice-ui-vue/utils/`:
- **`currency.ts`**: Mandatory helper for all monetary values and pricing UI.
- **`date.ts`**: Mandatory helper for all date/timestamp formatting.
- **`fuzzy.ts`**: Mandatory helper for implementing robust, real-time search logic.
- **`theme.ts`**: Use for accessing or modifying theme-related tokens and states.

---

## 🛠️ 5. Development Workflow for AI
1.  **Check Components**: Before writing a UI block, verify the existing Alice components.
2.  **Verify Props**: If adding a prop, ensure it exists in the source code.
3.  **Use Helpers**: Never write hardcoded date or currency formatters; use the centralized utils.
4.  **Propose Improvements**: If a design requires a class you can't satisfy with props, propose adding a new variant or prop to the library component.
