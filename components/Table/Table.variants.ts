import { cva } from 'class-variance-authority'

// Opaque backgrounds are mandatory so sticky (frozen) cells never bleed scrolling content underneath.
// Light mode scale: white (even) -> slate-100 (odd zebra) -> primary-100 (hover) -> primary-200 (selected).
// Dark mode scale: slate-950 (even) -> slate-900 (odd zebra) -> opaque primary-500/18% mix (hover) -> opaque primary-500/30% mix (selected).
const selectedBg = '!bg-primary-200 dark:!bg-alice-table-selected-dark'
const baseBg = 'bg-white dark:bg-slate-950'
const stripeBg = 'bg-slate-100 dark:bg-slate-900'
const hoverClasses = 'hover:bg-primary-100 dark:hover:bg-alice-table-hover-dark'
const groupHoverClasses = 'group-hover:bg-primary-100 dark:group-hover:bg-alice-table-hover-dark'

export const tableVariants = {
  header: `sticky top-0 z-50 text-xs uppercase text-gray-500 dark:text-gray-400 font-semibold tracking-wider ${baseBg}`,
  selectionCell: `w-12 px-3 py-2 text-center sticky left-0 z-50 border-b border-slate-200/80 dark:border-white/10 ${baseBg}`,
  frozenShadowLeft:
    'shadow-[5px_0_6px_-4px_rgba(15,23,42,0.14)] dark:shadow-[5px_0_8px_-4px_rgba(0,0,0,0.55)]',
  frozenShadowRight:
    'shadow-[-5px_0_6px_-4px_rgba(15,23,42,0.14)] dark:shadow-[-5px_0_8px_-4px_rgba(0,0,0,0.55)]',
  groupHeaderCell: cva(
    'px-2 py-1.5 border-b border-r border-slate-200/90 dark:border-slate-700/80 last:border-r-0 whitespace-nowrap select-none text-[11px] uppercase text-slate-600 dark:text-slate-300 font-bold tracking-wider text-center bg-slate-100 dark:bg-slate-900',
    {
      variants: {
        frozen: {
          true: 'sticky z-50',
          false: '',
        },
        frozenRight: {
          true: 'sticky z-50',
          false: '',
        },
      },
    },
  ),
  headerCell: cva(
    `px-2 py-2 border-b border-slate-200/80 dark:border-white/10 whitespace-nowrap group select-none relative text-xs uppercase text-gray-600 dark:text-gray-400 font-semibold tracking-wider ${baseBg}`,
    {
      variants: {
        sortable: {
          true: 'cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800',
          false: '',
        },
        frozen: {
          true: 'sticky z-50',
          false: '',
        },
        frozenRight: {
          true: 'sticky z-50',
          false: '',
        },
        dragging: {
          true: 'opacity-50',
          false: '',
        },
        divided: {
          true: 'border-r border-slate-200/70 dark:border-slate-700 last:border-r-0',
          false: '',
        },
      },
    },
  ),
  // Avoid `transition-colors` on virtualized rows/cells so fast scrolling never animates zebra parity swaps.
  row: cva('group', {
    variants: {
      selected: {
        true: selectedBg,
        false: '',
      },
      striped: {
        true: '',
        false: `${baseBg} ${hoverClasses}`,
      },
      isEvenIndex: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      {
        selected: false,
        striped: true,
        isEvenIndex: true,
        class: `${baseBg} ${hoverClasses}`,
      },
      {
        selected: false,
        striped: true,
        isEvenIndex: false,
        class: `${stripeBg} ${hoverClasses}`,
      },
    ],
    defaultVariants: {
      selected: false,
      striped: true,
      isEvenIndex: false,
    },
  }),
  cell: cva(
    'border-b border-slate-200/70 dark:border-slate-700',
    {
      variants: {
        wrap: {
          true: 'whitespace-normal',
          false: 'whitespace-nowrap',
        },
        frozen: {
          true: 'sticky z-30',
          false: '',
        },
        frozenRight: {
          true: 'sticky z-30',
          false: '',
        },
        selected: {
          true: selectedBg,
          false: '',
        },
        dragging: {
          true: 'alice-column-moving animate-alice-pulse-subtle bg-primary-50/20 dark:bg-primary-900/10 border-x border-primary-200/30 dark:border-primary-700/30 grayscale-[0.1]',
          false: '',
        },
        divided: {
          true: 'border-r border-slate-200/70 dark:border-slate-700 last:border-r-0',
          false: '',
        },
        striped: {
          true: '',
          false: '',
        },
        isEvenIndex: {
          true: '',
          false: '',
        },
      },
      compoundVariants: [
        {
          frozen: true,
          striped: true,
          isEvenIndex: true,
          selected: false,
          class: `${baseBg} ${groupHoverClasses}`,
        },
        {
          frozen: true,
          striped: true,
          isEvenIndex: false,
          selected: false,
          class: `${stripeBg} ${groupHoverClasses}`,
        },
        {
          frozenRight: true,
          striped: true,
          isEvenIndex: true,
          selected: false,
          class: `${baseBg} ${groupHoverClasses}`,
        },
        {
          frozenRight: true,
          striped: true,
          isEvenIndex: false,
          selected: false,
          class: `${stripeBg} ${groupHoverClasses}`,
        },
        {
          frozen: true,
          striped: false,
          selected: false,
          class: `${baseBg} ${groupHoverClasses}`,
        },
        {
          frozenRight: true,
          striped: false,
          selected: false,
          class: `${baseBg} ${groupHoverClasses}`,
        },
      ],
      defaultVariants: {
        wrap: false,
      },
    },
  ),
}
