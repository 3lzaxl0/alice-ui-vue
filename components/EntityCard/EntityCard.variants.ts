import { cva } from "class-variance-authority";

export const entityCardVariants = cva(
  "",
  {
    variants: {
      selectable: {
        true: "cursor-pointer transition-all duration-300 select-none",
        false: ""
      },
      active: {
        true: "border-primary-500! dark:border-primary-400!",
        false: ""
      }
    },
    compoundVariants: [
      {
        selectable: true,
        active: false,
        class: "hover:bg-gray-50/50 dark:hover:bg-white/5"
      }
    ],
    defaultVariants: {
      selectable: false,
      active: false
    }
  }
);

export const overlayVariants = cva(
  "absolute inset-0 flex items-center justify-center z-10 pointer-events-none rounded-[inherit] backdrop-blur-[1px]",
  {
    variants: {
      variant: {
        error: "bg-error-50/70 dark:bg-error-950/60",
        warning: "bg-warning-50/70 dark:bg-warning-950/60",
        info: "bg-primary-50/70 dark:bg-primary-950/60",
        success: "bg-success-50/70 dark:bg-success-950/60",
        default: "bg-gray-50/70 dark:bg-slate-900/60"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
