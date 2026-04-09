// Composable lightbox vanilla (zéro dépendance)
export function useLightbox() {
  const lightboxSrc = ref<string | null>(null)
  const lightboxAlt = ref('')

  const openLightbox = (src: string, alt: string = '') => {
    lightboxSrc.value = src
    lightboxAlt.value = alt
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    lightboxSrc.value = null
    lightboxAlt.value = ''
    document.body.style.overflow = ''
  }

  const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox()
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
    document.body.style.overflow = ''
  })

  return {
    lightboxSrc,
    lightboxAlt,
    openLightbox,
    closeLightbox,
  }
}
