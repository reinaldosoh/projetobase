<template>
  <span
    class="inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-medium"
    :class="[variantClasses, props.class]"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'info' | 'warning' | 'danger' | 'success'
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'info',
  class: '',
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'info':
      return 'bg-accent-info/20 text-accent-info'
    case 'warning':
      return 'bg-accent-warning/20 text-accent-warning'
    case 'danger':
      return 'bg-accent-danger/20 text-accent-danger'
    case 'success':
      return 'bg-accent-secondary/20 text-accent-secondary'
    default:
      return ''
  }
})
</script>
