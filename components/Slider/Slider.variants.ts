import { cva } from "class-variance-authority";

export const sliderTrackVariants = cva(
  "relative w-full rounded-full transition-colors duration-200 outline-none select-none",
  {
    variants: {
      size: {
        sm: "h-1",
        md: "h-1.5",
        lg: "h-2",
      },
      disabled: {
        true: "opacity-40 cursor-not-allowed",
        false: "cursor-pointer",
      }
    },
    defaultVariants: {
      size: "md",
      disabled: false,
    }
  }
);

export const sliderThumbVariants = cva(
  "absolute top-1/2 -translate-y-1/2 rounded-full border border-white/10 shadow-md transition-all duration-150 cursor-grab active:cursor-grabbing hover:scale-110 active:scale-125",
  {
    variants: {
      size: {
        sm: "w-3 h-3",
        md: "w-4 h-4",
        lg: "w-5 h-5",
      },
      variant: {
        primary: "bg-primary-600 hover:bg-primary-500",
        success: "bg-success-600 hover:bg-success-500",
        warning: "bg-warning-600 hover:bg-warning-500",
        error: "bg-error-600 hover:bg-error-500",
        info: "bg-info-600 hover:bg-info-500",
        neutral: "bg-slate-400 hover:bg-slate-300",
      }
    },
    defaultVariants: {
      size: "md",
      variant: "primary",
    }
  }
);
