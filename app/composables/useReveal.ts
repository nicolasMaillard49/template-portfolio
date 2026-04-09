// Composable IntersectionObserver pour les révélations au scroll
export function useReveal() {
  const initReveal = () => {
    if (typeof window === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    document.querySelectorAll('.reveal').forEach((el) => {
      observer.observe(el)
    })

    return observer
  }

  onMounted(() => {
    // Délai pour que Nuxt ait fini de rendre
    nextTick(() => {
      setTimeout(initReveal, 100)
    })
  })
}
