import { cva } from 'class-variance-authority'

export const toastCardVariants = cva(
  'pointer-events-auto relative flex items-start gap-3.5 w-full overflow-hidden rounded-2xl border bg-white dark:bg-slate-900 pl-5 pr-3.5 py-3.5 shadow-xl shadow-slate-900/12 dark:shadow-2xl dark:shadow-black/60 transition-all duration-200',
  {
    variants: {
      type: {
        success: 'border-success-300 dark:border-success-600/50',
        warning: 'border-warning-300 dark:border-warning-500/50',
        error: 'border-error-300 dark:border-error-500/50',
        info: 'border-info-300 dark:border-info-500/50',
        date: 'border-slate-300 dark:border-slate-700',
        neutral: 'border-slate-300 dark:border-slate-700',
      },
    },
    defaultVariants: {
      type: 'info',
    },
  },
)

export const toastAccentVariants = cva('absolute inset-y-0 left-0 w-1.5', {
  variants: {
    type: {
      success: 'bg-success-500',
      warning: 'bg-warning-500',
      error: 'bg-error-500',
      info: 'bg-info-500',
      date: 'bg-slate-600 dark:bg-slate-400',
      neutral: 'bg-slate-600 dark:bg-slate-400',
    },
  },
  defaultVariants: {
    type: 'info',
  },
})

export const toastIconVariants = cva(
  'shrink-0 flex items-center justify-center w-9 h-9 rounded-xl text-white shadow-sm',
  {
    variants: {
      type: {
        success: 'bg-success-500 shadow-success-500/30',
        warning: 'bg-warning-500 shadow-warning-500/30',
        error: 'bg-error-500 shadow-error-500/30',
        info: 'bg-info-500 shadow-info-500/30',
        date: 'bg-slate-700 dark:bg-slate-600 shadow-slate-700/20',
        neutral: 'bg-slate-700 dark:bg-slate-600 shadow-slate-700/20',
      },
    },
    defaultVariants: {
      type: 'info',
    },
  },
)

export const toastProgressVariants = cva('h-full origin-left', {
  variants: {
    type: {
      success: 'bg-success-500',
      warning: 'bg-warning-500',
      error: 'bg-error-500',
      info: 'bg-info-500',
      date: 'bg-slate-500',
      neutral: 'bg-slate-500',
    },
  },
  defaultVariants: {
    type: 'info',
  },
})
