<template>
  <div
    class="bg-bg-elevated border border-border-subtle shadow-soft rounded-md p-4 transition-all duration-200"
    :class="props.class"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  class: '',
})
</script>
