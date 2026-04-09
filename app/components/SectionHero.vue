<script setup lang="ts">
import { config } from '~/config'

const handleCta = () => {
  const el = document.querySelector('#realisations')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="accueil"
    class="relative h-screen min-h-[600px] flex items-end overflow-hidden"
    aria-label="Section d'accueil"
  >
    <!-- Image de fond plein écran -->
    <div class="absolute inset-0 z-0">
      <img
        src="https://placehold.co/1920x1080/2D5016/FAFAF8?text=Votre+meilleure+réalisation+ici+(1920×1080)"
        alt="Réalisation phare — jardin paysagiste"
        class="w-full h-full object-cover"
        loading="eager"
        fetchpriority="high"
      />
      <!-- Gradient sombre en bas -->
      <div class="absolute inset-0 bg-gradient-to-t from-anthracite/85 via-anthracite/30 to-transparent" />
    </div>

    <!-- Contenu hero -->
    <div class="relative z-10 section-container pb-16 lg:pb-24 w-full">
      <div class="max-w-2xl">

        <!-- Badge métier -->
        <div class="inline-flex items-center gap-2 mb-6 animate-fade-in" style="animation-delay: 0.2s">
          <div class="w-8 h-0.5 bg-accent" />
          <span class="text-xs tracking-[0.2em] uppercase text-white/80 font-medium">
            {{ config.metier }}
          </span>
        </div>

        <!-- Titre principal -->
        <h1 class="font-serif text-display-xl text-white mb-6 animate-fade-up" style="animation-delay: 0.3s; animation-fill-mode: both">
          {{ config.nom }}
        </h1>

        <!-- Slogan -->
        <p class="text-white/80 text-lg lg:text-xl font-light mb-10 animate-fade-up" style="animation-delay: 0.5s; animation-fill-mode: both">
          {{ config.slogan }}
        </p>

        <!-- CTA -->
        <div class="flex flex-wrap gap-4 animate-fade-up" style="animation-delay: 0.7s; animation-fill-mode: both">
          <button @click="handleCta" class="btn-primary">
            Voir mes réalisations
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          <a
            :href="`tel:${config.telephone.replace(/\s/g, '')}`"
            class="btn-outline text-white border-white hover:bg-white hover:text-anthracite"
          >
            {{ config.telephone }}
          </a>
        </div>

      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 right-8 z-10 hidden lg:block animate-bounce" aria-hidden="true">
      <div class="w-px h-12 bg-white/40 mx-auto" />
    </div>
  </section>
</template>
