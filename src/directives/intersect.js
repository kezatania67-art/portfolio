// Simple intersection observer directive to add the `is-visible` class
export default {
  mounted(el, binding) {
    const options = { threshold: 0.12 }
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          if (binding && binding.modifiers && binding.modifiers.once) {
            obs.unobserve(entry.target)
          }
        }
      })
    }, options)

    observer.observe(el)
    el._io = observer
  },
  unmounted(el) {
    if (el._io) el._io.disconnect()
  }
}
