<script setup lang="ts">
defineProps<{
  label: string
  image: string
  url: string
}>()
</script>

<template>
  <a
    class="social-link"
    :href="url"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`${label} (opens in a new tab)`"
  >
    <img :src="image" alt="" width="20" height="20">
    {{ label }}
  </a>
</template>
