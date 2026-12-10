import { cva } from "class-variance-authority";

export const containerVariants = cva(
  "inline-flex flex-wrap max-w-full gap-0.5 p-1 rounded-xl bg-gray-100 dark:bg-slate-900/50 border border-gray-200 dark:border-white/5 select-none items-center transition-all duration-200",
  {
    variants: {
      expanded: {
        true: "w-full flex",
        false: "w-fit",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed pointer-events-none",
        false: "",
      },
    },
    defaultVariants: {
      expanded: false,
      disabled: false,
    },
  }
);

export const buttonVariants = cva(
  "relative flex items-center justify-center gap-1.5 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/30 select-none cursor-pointer [&_svg]:shrink-0",
  {
    variants: {
      active: {
        true: "bg-white dark:bg-slate-800 text-gray-900 dark:text-white shadow-sm font-semibold",
        false: "text-gray-400 hover:text-gray-600 dark:text-slate-500 dark:hover:text-slate-300 hover:bg-black/[0.02] dark:hover:bg-white/[0.02]",
      },
      size: {
        sm: "px-2 py-1 text-[10px] [&_svg]:w-3 [&_svg]:h-3",
        md: "px-3 py-1.5 text-xs [&_svg]:w-3.5 [&_svg]:h-3.5",
        lg: "px-4 py-2 text-sm [&_svg]:w-4 [&_svg]:h-4",
      },
      expanded: {
        true: "flex-1",
        false: "",
      },
      disabled: {
        true: "cursor-not-allowed pointer-events-none opacity-50",
        false: "",
      },
    },
    defaultVariants: {
      active: false,
      size: "md",
      expanded: false,
      disabled: false,
    },
  }
);

