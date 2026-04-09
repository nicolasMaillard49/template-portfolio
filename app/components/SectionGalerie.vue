<script setup lang="ts">
import { config } from '~/config'

const { lightboxSrc, lightboxAlt, openLightbox, closeLightbox } = useLightbox()
useReveal()
</script>

<template>
  <section class="py-section bg-creme" aria-label="Galerie de réalisations">
    <div class="section-container">

      <!-- En-tête -->
      <div class="text-center mb-12 reveal">
        <p class="section-label mb-3">Portfolio</p>
        <h2 class="section-title mb-4">La qualité en images</h2>
        <p class="text-neutral-600 max-w-xl mx-auto">
          Un aperçu de nos plus belles réalisations. Cliquez sur une photo pour l'agrandir.
        </p>
      </div>

      <!-- Galerie masonry -->
      <div class="masonry-grid reveal">
        <div
          v-for="(item, i) in config.galerie"
          :key="i"
          class="masonry-item group cursor-pointer"
          @click="openLightbox(item.src, item.alt)"
          tabindex="0"
          role="button"
          :aria-label="`Voir en grand : ${item.alt}`"
          @keydown.enter="openLightbox(item.src, item.alt)"
          @keydown.space.prevent="openLightbox(item.src, item.alt)"
        >
          <div class="relative overflow-hidden">
            <img
              :src="item.src"
              :alt="item.alt"
              loading="lazy"
              class="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <!-- Overlay hover -->
            <div class="absolute inset-0 bg-anthracite/0 group-hover:bg-anthracite/30 transition-all duration-300 flex items-center justify-center">
              <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full p-3">
                <svg class="w-5 h-5 text-anthracite" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-opacity duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity duration-200"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="lightboxSrc"
          class="lightbox-overlay"
          @click.self="closeLightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="lightboxAlt"
        >
          <button
            class="lightbox-close"
            @click="closeLightbox"
            aria-label="Fermer la lightbox"
          >
            ✕
          </button>
          <img
            :src="lightboxSrc"
            :alt="lightboxAlt"
            class="max-w-[90vw] max-h-[90vh] object-contain"
          />
          <div class="absolute bottom-6 text-white/60 text-sm">{{ lightboxAlt }}</div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
