import { cva } from "class-variance-authority";

export const iconContainerVariants = cva(
  "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-primary-50 dark:bg-primary-900/20 text-primary-500",
        success: "bg-success-50 dark:bg-success-900/20 text-success-500",
        warning: "bg-warning-50 dark:bg-warning-900/20 text-warning-500",
        error: "bg-error-50 dark:bg-error-900/20 text-error-500",
        info: "bg-info-50 dark:bg-info-900/20 text-info-500",
        default: "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
      }
    },
    defaultVariants: {
      variant: "primary"
    }
  }
);
