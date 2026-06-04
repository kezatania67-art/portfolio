export default {
  mounted(el) {
    // Add the structural base animation class automatically
    el.classList.add('reveal-on-scroll')
    
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in-view')
          // Optional: stop observing once it has animated in
          // observer.unobserve(el)
        }
      },
      {
        root: null, // browser viewport
        threshold: 0.15, // trigger when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px'
      }
    )
    observer.observe(el)
    el._observer = observer
  },
  unmounted(el) {
    if (el._observer) {
      el._observer.unobserve(el)
    }
  }
}