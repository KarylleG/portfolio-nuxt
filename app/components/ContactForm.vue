<script setup lang="ts">
/*
 * "Send me a message" form. It posts the message to the site's own server
 * (server/api/contact.post.ts), which emails it to Karylle.
 */
const name = ref('')
const email = ref('')
const message = ref('')
const website = ref('') // hidden trap field: real visitors leave it empty, bots fill it in

const sending = ref(false)
const status = ref('')
const statusType = ref<'success' | 'error' | ''>('')

const sendMessage = async () => {
  sending.value = true
  status.value = ''
  statusType.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { name: name.value, email: email.value, message: message.value, website: website.value }
    })
    status.value = 'Thanks! Your message was sent. I’ll get back to you soon.'
    statusType.value = 'success'
    name.value = ''
    email.value = ''
    message.value = ''
  } catch (error: any) {
    // Show the server's explanation if it sent one, otherwise a general message.
    status.value = error?.data?.statusMessage
      || 'Sorry, your message couldn’t be sent. Please try again, or reach me on LinkedIn.'
    statusType.value = 'error'
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <section class="contact-card" aria-labelledby="contact-card-title">
    <h2 id="contact-card-title">Send me a message</h2>
    <p class="contact-card-intro">I'll get back to you as soon as I can.</p>

    <form class="contact-form" @submit.prevent="sendMessage">
      <div class="contact-field">
        <label for="contact-name">Name</label>
        <input id="contact-name" v-model="name" type="text" name="name" autocomplete="name" placeholder="Your name" maxlength="100" required>
      </div>

      <div class="contact-field">
        <label for="contact-email">Email</label>
        <input id="contact-email" v-model="email" type="email" name="email" autocomplete="email" placeholder="you@example.com" maxlength="200" required>
      </div>

      <div class="contact-field">
        <label for="contact-message">Message</label>
        <textarea id="contact-message" v-model="message" name="message" placeholder="What would you like to say?" maxlength="5000" required />
      </div>

      <!-- Spam trap: hidden from people and screen readers, so only bots fill it in. -->
      <div class="contact-trap" aria-hidden="true">
        <label for="contact-website">Website</label>
        <input id="contact-website" v-model="website" type="text" name="website" tabindex="-1" autocomplete="off">
      </div>

      <button class="contact-submit" type="submit" :disabled="sending">
        {{ sending ? 'Sending…' : 'Send Message' }}
      </button>

      <p
        v-if="status"
        class="contact-form-status"
        :class="statusType === 'success' ? 'is-success' : 'is-error'"
        role="status"
      >
        {{ status }}
      </p>
    </form>
  </section>
</template>
