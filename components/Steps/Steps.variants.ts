import { cva } from "class-variance-authority";

export const bubbleVariants = cva(
  "w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-300 text-sm font-bold",
  {
    variants: {
      variant: {
        primary: "",
        success: "",
        warning: "",
        error: "",
        info: "",
      },
      state: {
        pending: "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-400",
        active: "shadow-md scale-110 text-white",
        done: "text-white",
      }
    },
    compoundVariants: [
      // active
      { variant: "primary", state: "active", class: "bg-primary-600 border-primary-600 dark:bg-primary-500 dark:border-primary-500" },
      { variant: "success", state: "active", class: "bg-success-600 border-success-600 dark:bg-success-500 dark:border-success-500" },
      { variant: "warning", state: "active", class: "bg-warning-500 border-warning-500 dark:bg-warning-400 dark:border-warning-400" },
      { variant: "error", state: "active", class: "bg-error-600 border-error-600 dark:bg-error-500 dark:border-error-500" },
      { variant: "info", state: "active", class: "bg-info-600 border-info-600 dark:bg-info-500 dark:border-info-500" },
      // done
      { variant: "primary", state: "done", class: "bg-primary-600 border-primary-600 dark:bg-primary-500 dark:border-primary-500" },
      { variant: "success", state: "done", class: "bg-success-600 border-success-600 dark:bg-success-500 dark:border-success-500" },
      { variant: "warning", state: "done", class: "bg-warning-500 border-warning-500 dark:bg-warning-400 dark:border-warning-400" },
      { variant: "error", state: "done", class: "bg-error-600 border-error-600 dark:bg-error-500 dark:border-error-500" },
      { variant: "info", state: "done", class: "bg-info-600 border-info-600 dark:bg-info-500 dark:border-info-500" },
    ],
    defaultVariants: {
      variant: "primary",
      state: "pending",
    }
  }
);

export const connectorVariants = cva(
  "flex-1 h-0.5 transition-colors duration-500",
  {
    variants: {
      variant: {
        primary: "",
        success: "",
        warning: "",
        error: "",
        info: "",
      },
      state: {
        pending: "bg-slate-200 dark:bg-slate-700",
        active: "",
        done: "",
      }
    },
    compoundVariants: [
      { variant: "primary", state: "active", class: "bg-primary-600 dark:bg-primary-500" },
      { variant: "success", state: "active", class: "bg-success-600 dark:bg-success-500" },
      { variant: "warning", state: "active", class: "bg-warning-500 dark:bg-warning-400" },
      { variant: "error", state: "active", class: "bg-error-600 dark:bg-error-500" },
      { variant: "info", state: "active", class: "bg-info-600 dark:bg-info-500" },
      
      { variant: "primary", state: "done", class: "bg-primary-600 dark:bg-primary-500" },
      { variant: "success", state: "done", class: "bg-success-600 dark:bg-success-500" },
      { variant: "warning", state: "done", class: "bg-warning-500 dark:bg-warning-400" },
      { variant: "error", state: "done", class: "bg-error-600 dark:bg-error-500" },
      { variant: "info", state: "done", class: "bg-info-600 dark:bg-info-500" },
    ],
    defaultVariants: {
      variant: "primary",
      state: "pending",
    }
  }
);

export const labelVariants = cva(
  "text-xs font-semibold transition-colors duration-300",
  {
    variants: {
      variant: {
        primary: "",
        success: "",
        warning: "",
        error: "",
        info: "",
      },
      state: {
        pending: "text-slate-400 dark:text-slate-600",
        active: "",
        done: "text-slate-500 dark:text-slate-400",
      }
    },
    compoundVariants: [
      { variant: "primary", state: "active", class: "text-primary-600 dark:text-primary-400" },
      { variant: "success", state: "active", class: "text-success-600 dark:text-success-400" },
      { variant: "warning", state: "active", class: "text-warning-600 dark:text-warning-400" },
      { variant: "error", state: "active", class: "text-error-600 dark:text-error-400" },
      { variant: "info", state: "active", class: "text-info-600 dark:text-info-400" },
    ],
    defaultVariants: {
      variant: "primary",
      state: "pending",
    }
  }
);
