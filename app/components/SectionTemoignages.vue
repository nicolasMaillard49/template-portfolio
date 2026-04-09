<script setup lang="ts">
import { config } from '~/config'
useReveal()
</script>

<template>
  <section class="py-section bg-neutral-100" aria-label="Témoignages clients">
    <div class="section-container">

      <!-- En-tête -->
      <div class="text-center mb-14 reveal">
        <p class="section-label mb-3">Ils nous font confiance</p>
        <h2 class="section-title">Ce que disent nos clients</h2>
      </div>

      <!-- Cartes témoignages -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <article
          v-for="(temoignage, i) in config.temoignages"
          :key="i"
          :class="['bg-white p-8 relative reveal', `reveal-delay-${i + 1}`]"
        >
          <!-- Guillemets décoratifs -->
          <div class="text-6xl font-serif text-accent/20 leading-none absolute top-4 right-6" aria-hidden="true">"</div>

          <!-- Étoiles -->
          <div class="flex gap-1 mb-5" :aria-label="`Note : ${temoignage.note} étoiles sur 5`">
            <span
              v-for="star in 5"
              :key="star"
              :class="[
                'text-sm',
                star <= temoignage.note ? 'text-accent' : 'text-neutral-200'
              ]"
              aria-hidden="true"
            >★</span>
          </div>

          <!-- Citation -->
          <blockquote class="text-neutral-600 text-sm leading-relaxed mb-6 italic">
            "{{ temoignage.texte }}"
          </blockquote>

          <!-- Client -->
          <div class="flex items-center gap-3">
            <img
              :src="temoignage.photo"
              :alt="`Photo de ${temoignage.nom}`"
              class="w-10 h-10 rounded-full object-cover shrink-0"
              loading="lazy"
            />
            <div>
              <div class="font-semibold text-sm text-anthracite">{{ temoignage.nom }}</div>
              <div class="text-xs text-neutral-400">{{ temoignage.localisation }}</div>
            </div>
          </div>
        </article>
      </div>

    </div>
  </section>
</template>
