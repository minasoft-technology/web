export function useScrollAnimation() {
  const observer = ref<IntersectionObserver | null>(null)

  const initScrollAnimations = () => {
    if (typeof window === 'undefined') return

    observer.value = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    )

    // Observe all elements with animation classes
    document.querySelectorAll('.animate-on-scroll, .stagger-children, .img-reveal').forEach((el) => {
      observer.value?.observe(el)
    })
  }

  const cleanup = () => {
    if (observer.value) {
      observer.value.disconnect()
      observer.value = null
    }
  }

  onMounted(() => {
    nextTick(() => {
      initScrollAnimations()
    })
  })

  onUnmounted(() => {
    cleanup()
  })

  return {
    initScrollAnimations,
    cleanup
  }
}
