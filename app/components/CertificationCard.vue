<script setup lang="ts">
defineProps<{
  title: string
  image: string
  alt: string
  verification?: string
  verifyUrl?: string
  provider: string
}>()

const emit = defineEmits<{
  view: [image: string, title: string]
}>()
</script>

<template>
  <article class="card certification-card h-full w-96 max-w-full border border-base-300 bg-base-100 shadow-sm transition-shadow duration-200 hover:shadow-md sm:max-w-96 sm:w-[calc((100%-1.5rem)/2)] xl:w-96">
    <figure class="px-10 pt-10">
      <button class="h-56 w-full cursor-pointer rounded-xl border-0 bg-base-200 p-3 transition-colors duration-200 hover:bg-base-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" type="button" @click="emit('view', image, title)">
        <img :src="image" :alt="alt" width="1600" height="1236" loading="lazy" decoding="async" class="h-full w-full rounded-lg object-contain">
      </button>
    </figure>
    <div class="card-body items-center gap-3 text-center">
      <h2 class="card-title">{{ title }}</h2>
      <p>Issued by {{ provider }}</p>
      <p v-if="verification">Verification code: {{ verification }}</p>
      <!-- Holds the code's line so the Verify button sits at the same height on every card. -->
      <p v-else class="invisible" aria-hidden="true">Verification code</p>
      <div v-if="verifyUrl" class="card-actions mt-auto pt-2">
        <a
          class="cert-verify-button"
          :href="verifyUrl"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="`Verify ${title} certificate on ${provider} (opens in a new tab)`"
        >
          Verify
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
        </a>
      </div>
    </div>
  </article>
</template>
