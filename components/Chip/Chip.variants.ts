import { cva } from 'class-variance-authority'

export const chipVariants = cva(
  'inline-flex items-center justify-center font-bold transition-all duration-200 border select-none cursor-pointer focus:outline-none',
  {
    variants: {
      active: {
        true: 'bg-primary-600 text-white border-primary-600 shadow-xs ring-1 ring-primary-500/30',
        false: 'bg-white dark:bg-slate-800/80 border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-700/60',
      },
      size: {
        sm: 'px-2.5 py-0.5 text-xs rounded-alice-sm',
        md: 'px-3 py-1 text-xs rounded-alice-sm',
        lg: 'px-4 py-1.5 text-sm rounded-alice-md',
      },
      disabled: {
        true: 'opacity-50 pointer-events-none cursor-not-allowed',
        false: '',
      }
    },
    defaultVariants: {
      active: false,
      size: 'md',
      disabled: false,
    }
  }
)
