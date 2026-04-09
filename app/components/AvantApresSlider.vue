<script setup lang="ts">
const props = defineProps<{
  avant: string
  apres: string
  titreAvant?: string
  titreApres?: string
}>()

const containerRef = ref<HTMLElement | null>(null)
const position = ref(50) // % de la ligne de séparation
let isDragging = false

const getRelativeX = (clientX: number): number => {
  if (!containerRef.value) return 50
  const rect = containerRef.value.getBoundingClientRect()
  const x = clientX - rect.left
  return Math.max(0, Math.min(100, (x / rect.width) * 100))
}

// Souris
const onMouseDown = (e: MouseEvent) => {
  isDragging = true
  e.preventDefault()
}

const onMouseMove = (e: MouseEvent) => {
  if (!isDragging) return
  position.value = getRelativeX(e.clientX)
}

const onMouseUp = () => {
  isDragging = false
}

// Tactile
const onTouchStart = () => {
  isDragging = true
}

const onTouchMove = (e: TouchEvent) => {
  if (!isDragging) return
  position.value = getRelativeX(e.touches[0].clientX)
}

const onTouchEnd = () => {
  isDragging = false
}

// Clavier pour l'accessibilité
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'ArrowLeft') position.value = Math.max(0, position.value - 5)
  if (e.key === 'ArrowRight') position.value = Math.min(100, position.value + 5)
}

onMounted(() => {
  window.addEventListener('mouseup', onMouseUp)
  window.addEventListener('mousemove', onMouseMove)
  return () => {
    window.removeEventListener('mouseup', onMouseUp)
    window.removeEventListener('mousemove', onMouseMove)
  }
})
</script>

<template>
  <div
    ref="containerRef"
    class="avant-apres-container aspect-[4/3] w-full select-none"
    role="slider"
    :aria-valuenow="Math.round(position)"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-label="Comparaison avant/après — glissez pour voir"
    tabindex="0"
    @mousedown="onMouseDown"
    @touchstart.passive="onTouchStart"
    @touchmove.passive="onTouchMove"
    @touchend="onTouchEnd"
    @keydown="onKeydown"
  >
    <!-- Image "Après" (fond) -->
    <img
      :src="apres"
      alt="Après travaux"
      class="w-full h-full object-cover pointer-events-none"
      draggable="false"
      loading="lazy"
    />

    <!-- Image "Avant" (masquée par clip) -->
    <div
      class="avant-apres-before"
      :style="{ width: `${position}%` }"
    >
      <img
        :src="avant"
        alt="Avant travaux"
        draggable="false"
        loading="lazy"
      />
    </div>

    <!-- Ligne de séparation + handle -->
    <div
      class="avant-apres-handle"
      :style="{ left: `${position}%` }"
      aria-hidden="true"
    />

    <!-- Labels Avant / Après -->
    <div class="absolute bottom-4 left-4 z-20 pointer-events-none" aria-hidden="true">
      <span class="bg-anthracite/80 text-white text-xs px-2 py-1 font-medium tracking-wide">
        {{ titreAvant || 'AVANT' }}
      </span>
    </div>
    <div class="absolute bottom-4 right-4 z-20 pointer-events-none" aria-hidden="true">
      <span class="bg-white/90 text-anthracite text-xs px-2 py-1 font-medium tracking-wide">
        {{ titreApres || 'APRÈS' }}
      </span>
    </div>
  </div>
</template>
