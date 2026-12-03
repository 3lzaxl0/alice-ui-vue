import { cva } from 'class-variance-authority'

export const iconVariants = cva(
  'flex items-center justify-center shrink-0 transition-all duration-300',
  {
    variants: {
      variant: {
        primary: '',
        success: '',
        warning: '',
        error: '',
        info: '',
        neutral: '',
        ghost: '',
      },
      design: {
        soft: '',
        filled: '',
      },
      size: {
        xs: 'w-6 h-6 rounded-md',
        sm: 'w-8 h-8 rounded-lg',
        md: 'w-10 h-10 rounded-xl',
        lg: 'w-12 h-12 rounded-2xl',
        xl: 'w-14 h-14 rounded-3xl',
      },
      radius: {
        none: 'rounded-none',
        sm: 'rounded-sm',
        md: 'rounded-md',
        lg: 'rounded-lg',
        xl: 'rounded-xl',
        '2xl': 'rounded-2xl',
        full: 'rounded-full',
      },
    },
    compoundVariants: [
      // --- SOFT DESIGN (default) ---
      {
        variant: 'primary',
        design: 'soft',
        class: 'bg-primary-50 text-primary-500 dark:bg-primary-500/10',
      },
      {
        variant: 'success',
        design: 'soft',
        class: 'bg-success-50 text-success-500 dark:bg-success-500/10',
      },
      {
        variant: 'warning',
        design: 'soft',
        class: 'bg-warning-50 text-warning-500 dark:bg-warning-500/10',
      },
      {
        variant: 'error',
        design: 'soft',
        class: 'bg-error-50 text-error-500 dark:bg-error-500/10',
      },
      {
        variant: 'info',
        design: 'soft',
        class: 'bg-info-50 text-info-500 dark:bg-info-500/10',
      },
      {
        variant: 'neutral',
        design: 'soft',
        class: 'bg-gray-100 text-gray-500 dark:bg-slate-800 dark:text-gray-400',
      },
      {
        variant: 'ghost',
        design: 'soft',
        class: 'bg-transparent text-gray-500 dark:text-gray-400',
      },

      // --- FILLED DESIGN ---
      {
        variant: 'primary',
        design: 'filled',
        class: 'bg-primary-500 text-white dark:bg-primary-600',
      },
      {
        variant: 'success',
        design: 'filled',
        class: 'bg-success-500 text-white dark:bg-success-600',
      },
      {
        variant: 'warning',
        design: 'filled',
        class: 'bg-warning-500 text-white dark:bg-warning-600',
      },
      {
        variant: 'error',
        design: 'filled',
        class: 'bg-error-500 text-white dark:bg-error-600',
      },
      {
        variant: 'info',
        design: 'filled',
        class: 'bg-info-500 text-white dark:bg-info-600',
      },
      {
        variant: 'neutral',
        design: 'filled',
        class: 'bg-gray-600 text-white dark:bg-slate-600',
      },
      {
        variant: 'ghost',
        design: 'filled',
        class: 'bg-transparent text-gray-600 dark:text-gray-300',
      },
    ],
    defaultVariants: {
      variant: 'neutral',
      design: 'soft',
      size: 'md',
      radius: 'xl',
    },
  },
)
