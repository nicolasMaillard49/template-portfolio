<script setup lang="ts">
import { config } from '~/config'
useReveal()
</script>

<template>
  <section id="apropos" class="py-section bg-creme">
    <div class="section-container">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        <!-- Photo artisan -->
        <div class="relative reveal">
          <img
            :src="config.apropos.photo"
            :alt="`Portrait de ${config.nom}`"
            class="w-full aspect-[4/5] object-cover max-w-md mx-auto lg:mx-0"
            loading="lazy"
          />
          <!-- Cadre décoratif décalé -->
          <div
            class="absolute -bottom-4 -right-4 lg:-bottom-6 lg:-right-6 w-full max-w-md h-full -z-10 border-2 border-accent/30"
            aria-hidden="true"
          />

          <!-- Badges certifications -->
          <div class="absolute -bottom-6 left-4 flex gap-2 flex-wrap" aria-label="Certifications">
            <div
              v-for="cert in config.apropos.certifications"
              :key="cert"
              class="bg-anthracite text-white text-[10px] font-medium tracking-wide px-3 py-1.5 uppercase"
            >
              ✓ {{ cert }}
            </div>
          </div>
        </div>

        <!-- Contenu -->
        <div class="reveal reveal-delay-2 pt-8 lg:pt-0">
          <p class="section-label mb-3">À propos</p>
          <h2 class="section-title mb-6">{{ config.apropos.titre }}</h2>

          <p class="text-neutral-600 leading-relaxed mb-4">{{ config.apropos.texte1 }}</p>
          <p class="text-neutral-600 leading-relaxed mb-8">{{ config.apropos.texte2 }}</p>

          <!-- Valeurs -->
          <ul class="grid grid-cols-2 gap-3 mb-8" aria-label="Nos valeurs">
            <li
              v-for="valeur in config.apropos.valeurs"
              :key="valeur"
              class="flex items-center gap-2 text-sm text-anthracite font-medium"
            >
              <span class="w-1.5 h-1.5 bg-accent rounded-full shrink-0" aria-hidden="true" />
              {{ valeur }}
            </li>
          </ul>

          <!-- CTA -->
          <a href="#contact" class="btn-primary" @click.prevent="$el.closest('section').nextElementSibling?.nextElementSibling?.scrollIntoView({behavior:'smooth'})">
            Demander un devis gratuit
          </a>
        </div>

      </div>
    </div>
  </section>
</template>
