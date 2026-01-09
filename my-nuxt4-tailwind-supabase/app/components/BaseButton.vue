<template>
  <button
    :type="type"
    :disabled="disabled"
    class="inline-flex items-center justify-center font-medium transition-all duration-200 rounded-md px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[variantClasses, props.class]"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'ghost'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  type: 'button',
  disabled: false,
  class: '',
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'primary':
      return 'bg-accent-primary text-white hover:opacity-90 focus:ring-accent-primary'
    case 'secondary':
      return 'bg-accent-secondary text-white hover:opacity-90 focus:ring-accent-secondary'
    case 'ghost':
      return 'bg-transparent text-text-primary border border-border-subtle hover:bg-bg-elevated-soft focus:ring-border-subtle'
    default:
      return ''
  }
})
</script>
