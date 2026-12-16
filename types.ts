export type FilterType = 'text' | 'number' | 'date' | 'select' | 'tags' | 'currency'

export interface FilterOption {
  label: string
  value: string | number
}

export interface FilterValue {
  operator?: string
  value: unknown
}

export interface TableState {
  /** Schema version (v2+ persists only user-resized column widths) */
  v?: number
  columnWidths: Record<string, string>
  orderedColumnKeys: string[]
  hiddenColumns: string[]
  footerOperations?: Record<string, string>
  activeVariantName?: string | null
  sortColumn?: string | null
  sortDirection?: 'asc' | 'desc' | null
}

export interface TableVariant {
  name: string
  label: string
  state: TableState
  isPreset?: boolean
}

export interface Column<T> {
  header: string
  /** Optional parent group header label. Adjacent visible columns sharing the same group are merged under a top header row. */
  group?: string
  key: keyof T | string
  width?: string
  minWidth?: string
  maxWidth?: string
  sortable?: boolean
  defaultSort?: 'asc' | 'desc'
  filterable?: boolean
  frozen?: boolean // Sticky column on the left
  frozenRight?: boolean // Sticky column on the right
  hidden?: boolean // New: Toggle visibility
  hideFromMenu?: boolean // Hide from the column variants menu
  isKey?: boolean // Mark as primary key (or part of composite PK) for selection persistence
  type?: FilterType
  filterOptions?: FilterOption[] // For 'select' type
  render?: (item: T) => unknown // Optional custom render function (if not using slots)
  formatter?: (value: unknown, item?: T) => string // Custom formatter
  tooltipFormatter?: (value: unknown, item?: T) => string | undefined // Tooltip formatter
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default' | string
  variantMap?: Record<string, 'success' | 'warning' | 'error' | 'info' | 'default' | string>
  badgeType?: 'normal' | 'filled' | 'soft'
  // Advanced Formatting
  unitKey?: keyof T | string // Key for unit of measure
  unit?: string // Static unit string
  dateFormat?: 'iso' | 'full' | 'short' | 'raw' | 'datetime' | 'timestamp'
  currencyCode?: string
  align?: 'left' | 'center' | 'right'
  /** Allows multi-line text wrapping inside the cell while keeping fixed virtual-scroll rowHeight via automatic line-clamp. */
  wrap?: boolean
  // Text Truncation: truncate text at this many characters and show a "Ver más" link
  maxLength?: number
  // Presentation
  hideZero?: boolean // Hides the cell content if value is exactly 0 or '0'
  // Footer Aggregation
  footer?: 'sum' | 'avg' | 'count' | 'min' | 'max'
  // Image Support
  imageKey?: keyof T | string // Key for the image URL (supports dot notation)
  imageConfig?: {
    size?: number
    rounded?: 'sm' | 'md' | 'lg' | 'full'
    objectFit?: 'cover' | 'contain'
    preview?: boolean
  }
}

export interface SortState {
  column: string | null
  direction: 'asc' | 'desc' | null
}

export interface PropSpec {
  name: string
  type: string
  default: string
  description: string
}

export interface SlotSpec {
  name: string
  scope?: string
  state?: string
  description: string
}

export interface DemoOption {
  key: string
  label: string
  type: 'select' | 'boolean' | 'text'
  options?: string[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any
}

export interface StateShowcase {
  label: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  props: Record<string, any>
  /** Texto que se renderiza dentro del slot por defecto del componente */
  slotContent?: string
}

export interface ShowcaseSection {
  title: string
  items: StateShowcase[]
  /**
   * Si es false, los ítems se muestran directamente sin envoltura en AliceCard.
   * Útil para componentes como AliceButton donde el componente ya es el protagonista.
   * Por defecto: true
   */
  wrapInCard?: boolean
}

export interface ComponentDoc {
  name: string
  description: string
  category:
    | 'Acción'
    | 'Layout'
    | 'Contenedores'
    | 'Entradas'
    | 'Visualización'
    | 'Feedback'
    | 'Presentación'
    | 'Navegación'
    | 'Vistas'
    | 'Configuración'
  props: PropSpec[]
  slots?: SlotSpec[]
  demoOptions: DemoOption[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  codeTemplate: (options: Record<string, any>) => string
  statesShowcase?: StateShowcase[]
  showcaseSections?: ShowcaseSection[]
}

