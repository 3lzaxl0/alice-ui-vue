import { cva } from 'class-variance-authority'

export const colorSwatchVariants = cva(
  'inline-flex items-center justify-center transition-all duration-200 select-none cursor-pointer focus:outline-none',
  {
    variants: {
      mode: {
        pill: 'gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border',
        circle: 'w-7 h-7 rounded-full border relative hover:scale-105',
      },
      active: {
        true: '',
        false: '',
      },
      disabled: {
        true: 'opacity-50 pointer-events-none cursor-not-allowed',
        false: '',
      }
    },
    compoundVariants: [
      // Mode: Pill
      {
        mode: 'pill',
        active: true,
        class: 'bg-primary-50 dark:bg-primary-950/80 border-primary-500 text-primary-700 dark:text-primary-300 shadow-xs ring-1 ring-primary-500/20',
      },
      {
        mode: 'pill',
        active: false,
        class: 'bg-white dark:bg-slate-800/80 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-700/50',
      },
      // Mode: Circle
      {
        mode: 'circle',
        active: true,
        class: 'ring-2 ring-primary-500 ring-offset-2 border-primary-600 scale-105',
      },
      {
        mode: 'circle',
        active: false,
        class: 'border-gray-300 dark:border-slate-600',
      },
    ],
    defaultVariants: {
      mode: 'pill',
      active: false,
      disabled: false,
    }
  }
)
