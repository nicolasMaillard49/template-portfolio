<script setup lang="ts">
import { config } from '~/config'
useReveal()
</script>

<template>
  <section id="services" class="py-section bg-anthracite" aria-label="Nos services">
    <div class="section-container">

      <!-- En-tête -->
      <div class="text-center mb-16 reveal">
        <p class="section-label mb-3 text-accent">Ce que je fais</p>
        <h2 class="section-title mb-4 text-white">Mes services</h2>
        <p class="text-white/60 max-w-xl mx-auto">
          Un accompagnement complet, de la conception à la réalisation, pour que votre extérieur soit à la hauteur de vos ambitions.
        </p>
      </div>

      <!-- Cartes services -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <article
          v-for="(service, i) in config.services"
          :key="i"
          :class="[
            'group p-8 border border-white/10 hover:border-accent/50 transition-all duration-300 reveal',
            `reveal-delay-${i + 1}`
          ]"
        >
          <!-- Icône -->
          <div class="text-3xl mb-6 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
            {{ service.icone }}
          </div>

          <!-- Contenu -->
          <h3 class="font-serif text-lg text-white mb-3 group-hover:text-accent transition-colors duration-300">
            {{ service.titre }}
          </h3>
          <p class="text-white/60 text-sm leading-relaxed">
            {{ service.description }}
          </p>

          <!-- Ligne décorative -->
          <div class="mt-6 w-8 h-0.5 bg-accent/40 group-hover:w-full transition-all duration-500" aria-hidden="true" />
        </article>
      </div>

    </div>
  </section>
</template>
