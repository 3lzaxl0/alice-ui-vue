<script setup lang="ts">
import { computed } from "vue";

defineOptions({ name: "AliceGrid" });

interface Props {
  cols?: string | number; // Default columns: 1 to 12
  smCols?: string | number;
  mdCols?: string | number;
  lgCols?: string | number;
  xlCols?: string | number;
  gap?: "none" | "xs" | "sm" | "md" | "lg" | "xl";
  itemsAlign?: "start" | "center" | "end" | "stretch";
  autoFitMin?: string; // e.g. '240px'
}

const props = withDefaults(defineProps<Props>(), {
  cols: 1,
  gap: "md",
  itemsAlign: "stretch",
});

const gapClass = computed(() => {
  const map: Record<string, string> = {
    none: "gap-0",
    xs: "gap-2",
    sm: "gap-4",
    md: "gap-6",
    lg: "gap-8",
    xl: "gap-10",
  };
  return map[props.gap] || "gap-6";
});

const alignClass = computed(() => {
  const map: Record<string, string> = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
  };
  return map[props.itemsAlign] || "items-stretch";
});

const colsMap: Record<string | number, string> = {
  1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4',
  5: 'grid-cols-5', 6: 'grid-cols-6', 7: 'grid-cols-7', 8: 'grid-cols-8',
  9: 'grid-cols-9', 10: 'grid-cols-10', 11: 'grid-cols-11', 12: 'grid-cols-12',
}
const smColsMap: Record<string | number, string> = {
  1: 'sm:grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-4',
  5: 'sm:grid-cols-5', 6: 'sm:grid-cols-6', 7: 'sm:grid-cols-7', 8: 'sm:grid-cols-8',
  9: 'sm:grid-cols-9', 10: 'sm:grid-cols-10', 11: 'sm:grid-cols-11', 12: 'sm:grid-cols-12',
}
const mdColsMap: Record<string | number, string> = {
  1: 'md:grid-cols-1', 2: 'md:grid-cols-2', 3: 'md:grid-cols-3', 4: 'md:grid-cols-4',
  5: 'md:grid-cols-5', 6: 'md:grid-cols-6', 7: 'md:grid-cols-7', 8: 'md:grid-cols-8',
  9: 'md:grid-cols-9', 10: 'md:grid-cols-10', 11: 'md:grid-cols-11', 12: 'md:grid-cols-12',
}
const lgColsMap: Record<string | number, string> = {
  1: 'lg:grid-cols-1', 2: 'lg:grid-cols-2', 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5', 6: 'lg:grid-cols-6', 7: 'lg:grid-cols-7', 8: 'lg:grid-cols-8',
  9: 'lg:grid-cols-9', 10: 'lg:grid-cols-10', 11: 'lg:grid-cols-11', 12: 'lg:grid-cols-12',
}
const xlColsMap: Record<string | number, string> = {
  1: 'xl:grid-cols-1', 2: 'xl:grid-cols-2', 3: 'xl:grid-cols-3', 4: 'xl:grid-cols-4',
  5: 'xl:grid-cols-5', 6: 'xl:grid-cols-6', 7: 'xl:grid-cols-7', 8: 'xl:grid-cols-8',
  9: 'xl:grid-cols-9', 10: 'xl:grid-cols-10', 11: 'xl:grid-cols-11', 12: 'xl:grid-cols-12',
}

const responsiveCols = computed(() => {
  if (props.autoFitMin) return ""; // Ignorado si se usa auto-fit

  const classes = [colsMap[props.cols] || 'grid-cols-1'];

  if (props.smCols && smColsMap[props.smCols]) classes.push(smColsMap[props.smCols]);
  if (props.mdCols && mdColsMap[props.mdCols]) classes.push(mdColsMap[props.mdCols]);
  if (props.lgCols && lgColsMap[props.lgCols]) classes.push(lgColsMap[props.lgCols]);
  if (props.xlCols && xlColsMap[props.xlCols]) classes.push(xlColsMap[props.xlCols]);

  return classes.join(" ");
});

const gridStyle = computed(() => {
  if (props.autoFitMin) {
    return {
      gridTemplateColumns: `repeat(auto-fit, minmax(${props.autoFitMin}, 1fr))`
    }
  }
  return {}
});
</script>

<template>
  <div
    class="grid w-full"
    :class="[responsiveCols, gapClass, alignClass]"
    :style="gridStyle"
  >
    <slot />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
}
</style>
