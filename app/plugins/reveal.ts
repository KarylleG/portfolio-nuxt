/*
 * v-reveal: fades an element up the first time it scrolls into view.
 *
 * - Elements already on screen when the page opens are left alone: the page
 *   transition fades them in, and hiding them would make them flicker.
 * - Elements that come into view together (a row of cards) ripple in one
 *   after another, 70ms apart.
 * - Nothing animates for people who turn on reduced motion.
 *
 * Styles are the .reveal classes in main.css.
 */
const STAGGER_MS = 70
const MAX_STAGGER_STEPS = 6

export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  const getObserver = () => {
    observer ??= new IntersectionObserver((entries) => {
      entries
        .filter(entry => entry.isIntersecting)
        .forEach((entry, order) => {
          const el = entry.target as HTMLElement
          el.style.animationDelay = `${Math.min(order, MAX_STAGGER_STEPS) * STAGGER_MS}ms`
          el.classList.add('is-revealed')
          observer?.unobserve(el)
        })
    }, { rootMargin: '0px 0px -8% 0px' })
    return observer
  }

  nuxtApp.vueApp.directive<HTMLElement>('reveal', {
    // Rendered on the server as-is, so the content is there without JavaScript.
    getSSRProps: () => ({}),

    mounted(el) {
      if (!('IntersectionObserver' in window)) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (el.getBoundingClientRect().top < window.innerHeight) return

      el.classList.add('reveal')
      getObserver().observe(el)
    },

    unmounted(el) {
      observer?.unobserve(el)
    }
  })
})
