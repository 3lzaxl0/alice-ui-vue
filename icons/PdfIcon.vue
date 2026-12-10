<script setup lang="ts">
defineOptions({ name: 'AlicePdfIcon' })

withDefaults(
  defineProps<{
    size?: number | string
    strokeWidth?: number | string
  }>(),
  {
    size: 16,
    strokeWidth: 1.8,
  },
)
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M6 11V4a2 2 0 0 1 2-2h6l6 6v3" />
    <path d="M14 2v6h6" />
    <rect x="2.5" y="13" width="19" height="8.5" rx="1.8" />
    <text
      x="12"
      y="19.1"
      text-anchor="middle"
      font-family="Arial, Helvetica, sans-serif"
      font-size="6"
      font-weight="800"
      fill="currentColor"
      stroke="none"
    >
      PDF
    </text>
  </svg>
</template>
