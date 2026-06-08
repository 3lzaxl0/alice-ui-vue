import { cva } from "class-variance-authority";

export const trackVariants = cva(
  "relative rounded-full transition-all duration-300 flex items-center border select-none outline-none px-1",
  {
    variants: {
      variant: {
        primary: "", // Handled conditionally by component state
        status: "",  // Handled conditionally by component state
      },
      size: {
        sm: "w-11 h-6",
        md: "w-14 h-8",
        lg: "w-[4.5rem] h-10",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed grayscale",
        false: "cursor-pointer",
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "sm",
      disabled: false,
    }
  }
);

export const knobVariants = cva(
  "bg-white dark:bg-slate-900 rounded-full shadow-md transition-all duration-300 ease-out transform flex items-center justify-center",
  {
    variants: {
      size: {
        sm: "w-4 h-4",
        md: "w-6 h-6",
        lg: "w-8 h-8",
      }
    },
    defaultVariants: {
      size: "md",
    }
  }
);

