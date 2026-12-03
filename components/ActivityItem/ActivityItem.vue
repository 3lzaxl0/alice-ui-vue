<script setup lang="ts">
import { type Component } from 'vue'
import AliceBadge from '../Badge/Badge.vue'
import AliceText from '../Text/Text.vue'
import AliceLoading from '../Loading/Loading.vue'
import { activityItemVariants, iconContainerVariants, amountVariants } from './ActivityItem.variants'

defineOptions({ name: 'AliceActivityItem' })

const props = withDefaults(
  defineProps<{
    /** Icon component to display */
    icon?: Component
    /** Title of the activity */
    title?: string
    /** Subtitle or date of the activity */
    subtitle?: string
    /** Label for the status badge */
    badgeLabel?: string
    /** Variant for the AliceBadge */
    badgeVariant?: 'success' | 'warning' | 'error' | 'info' | 'default' | 'indigo' | 'purple' | 'pink' | 'cyan' | 'emerald' | 'amber' | 'blue' | 'violet' | 'teal'
    /** Amount or value to display on the right */
    amount?: string | number
    /** CSS class for the amount text */
    amountClass?: string
    /** Visual variant for the icon container and amount */
    variant?: 'success' | 'error' | 'info' | 'warning' | 'default'
    /** Whether the item is clickable */
    interactive?: boolean
    /** Loading state */
    loading?: boolean
    /** Whether to show a divider at the bottom (except for the last item) */
    divider?: boolean
    /** Whether to truncate title/subtitle to a single line */
    truncate?: boolean
  }>(),
  {
    title: '',
    badgeVariant: 'default',
    variant: 'default',
    interactive: false,
    loading: false,
    divider: false,
    truncate: true,
  }
)
</script>

<template>
  <div
    :class="activityItemVariants({ interactive: props.interactive, loading: props.loading, divider: props.divider })"
  >
    <AliceLoading :active="loading" :blur="false" :transparent="true" text="" />

    <div class="flex gap-4 min-w-0" :class="truncate ? 'items-center' : 'items-start'">
      <!-- Icon Container -->
      <div 
        v-if="icon || $slots.icon"
        :class="iconContainerVariants({ variant: props.variant })"
      >
        <slot name="icon">
          <component :is="icon" v-if="icon" :size="18" />
        </slot>
      </div>

      <!-- Text Content -->
      <div class="min-w-0 flex flex-col justify-center">
        <AliceText
          tag="p"
          weight="bold"
          :class="truncate ? 'truncate leading-tight' : 'whitespace-normal wrap-break-word leading-snug'"
        >
          <slot name="title">{{ title }}</slot>
        </AliceText>
        <div class="flex items-center gap-2 mt-0.5">
          <AliceText
            v-if="subtitle || $slots.subtitle"
            tag="span"
            variant="label"
            :class="['text-[10px]!', truncate ? 'truncate' : 'whitespace-normal wrap-break-word']"
          >
            <slot name="subtitle">{{ subtitle }}</slot>
          </AliceText>
          <AliceBadge
            v-if="badgeLabel"
            :variant="badgeVariant === 'default' && variant !== 'default' ? (variant as any) : badgeVariant"
            type="soft"
            :label="badgeLabel"
            class="text-[8px] h-4"
          />
        </div>
      </div>
    </div>

    <!-- Trailing Content -->
    <div class="flex items-center gap-3 shrink-0">
      <slot name="trailing">
        <AliceText
          v-if="amount !== undefined"
          tag="span"
          weight="black"
          :class="amountClass || amountVariants({ variant: props.variant })"
        >
          {{ amount }}
        </AliceText>
      </slot>
    </div>
  </div>
</template>
