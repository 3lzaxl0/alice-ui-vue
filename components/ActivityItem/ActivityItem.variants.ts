import { cva } from "class-variance-authority";

export const activityItemVariants = cva(
  "py-4 flex items-center justify-between group transition-colors px-2 rounded-alice-lg relative overflow-hidden",
  {
    variants: {
      interactive: {
        true: "cursor-pointer hover:bg-slate-50/80 dark:hover:bg-white/5 active:scale-[0.98]",
        false: ""
      },
      loading: {
        true: "opacity-50 pointer-events-none",
        false: ""
      },
      divider: {
        true: "border-b border-gray-100 dark:border-white/5 last:border-b-0",
        false: ""
      }
    },
    defaultVariants: {
      interactive: false,
      loading: false,
      divider: false
    }
  }
);

export const iconContainerVariants = cva(
  "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110",
  {
    variants: {
      variant: {
        success: "bg-success-50 dark:bg-success-500/10 text-success-600",
        error: "bg-error-50 dark:bg-error-500/10 text-error-600",
        info: "bg-info-50 dark:bg-info-500/10 text-info-600",
        warning: "bg-warning-50 dark:bg-warning-500/10 text-warning-600",
        default: "bg-slate-50 dark:bg-slate-800/50 text-slate-500"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export const amountVariants = cva(
  "text-sm tabular-nums",
  {
    variants: {
      variant: {
        success: "text-success-600",
        error: "text-error-600",
        info: "text-info-600",
        warning: "text-warning-600",
        default: "text-slate-900 dark:text-white"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
