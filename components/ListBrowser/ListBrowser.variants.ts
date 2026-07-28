import { cva } from 'class-variance-authority'

export const listBrowserContainerVariants = cva(
  'flex flex-col h-full',
  {
    variants: {
      width: {
        sm: 'w-64',
        md: 'w-80',
        lg: 'w-96',
      },
    },
    defaultVariants: {
      width: 'md',
    },
  }
)

export const listBrowserItemVariants = cva(
  'flex items-start gap-3 px-3 py-2.5 rounded-alice-sm cursor-pointer transition-all duration-200 text-left w-full select-none',
  {
    variants: {
      active: {
        true: 'bg-primary-50/80 dark:bg-primary-900/40 border border-primary-200 dark:border-primary-800 shadow-sm font-semibold',
        false: 'border border-transparent hover:bg-gray-50 dark:hover:bg-slate-800/40',
      },
    },
    defaultVariants: {
      active: false,
    },
  }
)
