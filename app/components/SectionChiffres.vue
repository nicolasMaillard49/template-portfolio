<script setup lang="ts">
import { config } from '~/config'
useReveal()
</script>

<template>
  <section class="py-section-sm bg-accent" aria-label="Chiffres clés">
    <div class="section-container">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <div
          v-for="(chiffre, i) in config.chiffres"
          :key="i"
          :class="['text-center reveal', `reveal-delay-${i + 1}`]"
        >
          <div class="font-serif text-4xl lg:text-5xl font-bold text-white mb-1">
            {{ chiffre.valeur }}<span v-if="chiffre.unite" class="text-2xl ml-1 font-normal">{{ chiffre.unite }}</span>
          </div>
          <div class="text-white/80 text-sm tracking-wide uppercase">{{ chiffre.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
