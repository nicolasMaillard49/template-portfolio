<script setup lang="ts">
import { config } from '~/config'
useReveal()
</script>

<template>
  <section id="realisations" class="py-section bg-neutral-100">
    <div class="section-container">

      <!-- En-tête section -->
      <div class="text-center mb-16 reveal">
        <p class="section-label mb-3">Avant / Après</p>
        <h2 class="section-title mb-4">Des transformations qui parlent</h2>
        <p class="text-neutral-600 max-w-xl mx-auto">
          Chaque projet est unique. Découvrez quelques-unes de nos réalisations et l'étendue des transformations accomplies.
        </p>
      </div>

      <!-- Grille des projets -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <article
          v-for="(projet, i) in config.projets"
          :key="i"
          :class="['reveal', `reveal-delay-${(i % 4) + 1}`]"
        >
          <!-- Slider avant/après -->
          <AvantApresSlider
            :avant="projet.avant"
            :apres="projet.apres"
          />

          <!-- Infos projet -->
          <div class="pt-5">
            <div class="flex items-start justify-between gap-4 mb-2">
              <h3 class="font-serif text-lg text-anthracite">{{ projet.titre }}</h3>
              <span class="text-xs tracking-wide text-neutral-400 shrink-0 pt-1">{{ projet.localisation }}</span>
            </div>
            <p class="text-sm text-neutral-600 leading-relaxed">{{ projet.description }}</p>
          </div>
        </article>
      </div>

      <!-- Note d'utilisation -->
      <p class="text-center text-xs text-neutral-400 mt-10 reveal reveal-delay-4">
        Glissez le curseur pour comparer avant/après — ou utilisez les touches ← →
      </p>

    </div>
  </section>
</template>
