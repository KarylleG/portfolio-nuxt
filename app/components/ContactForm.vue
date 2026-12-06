<script setup lang="ts">
/*
 * The site has no backend, so Send opens the visitor's own email app with
 * the message filled in, addressed to Karylle.
 */
const recipient = 'gimalaludk@gmail.com'

const name = ref('')
const email = ref('')
const message = ref('')
const status = ref('')

const sendMessage = () => {
  const subject = `Portfolio message from ${name.value.trim()}`
  const body = `${message.value.trim()}\n\n${name.value.trim()}\n${email.value.trim()}`
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  status.value = `Your email app should open with your message ready to send. If it doesn't, email me at ${recipient}.`
}
</script>

<template>
  <section class="contact-card" aria-labelledby="contact-card-title">
    <h2 id="contact-card-title">Send me a message</h2>
    <p class="contact-card-intro">I'll get back to you as soon as I can.</p>

    <form class="contact-form" @submit.prevent="sendMessage">
      <div class="contact-field">
        <label for="contact-name">Name</label>
        <input id="contact-name" v-model="name" type="text" name="name" autocomplete="name" placeholder="Your name" required>
      </div>

      <div class="contact-field">
        <label for="contact-email">Email</label>
        <input id="contact-email" v-model="email" type="email" name="email" autocomplete="email" placeholder="you@example.com" required>
      </div>

      <div class="contact-field">
        <label for="contact-message">Message</label>
        <textarea id="contact-message" v-model="message" name="message" placeholder="What would you like to say?" required />
      </div>

      <button class="contact-submit" type="submit">Send Message</button>

      <p v-if="status" class="contact-form-status" role="status">{{ status }}</p>
    </form>
  </section>
</template>
