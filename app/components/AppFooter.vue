<script setup lang="ts">
import { config } from '~/config'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-anthracite text-white/60 py-10">
    <div class="section-container">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">

        <div class="flex items-center gap-3">
          <div class="w-6 h-6 bg-accent flex items-center justify-center">
            <span class="text-white font-serif font-bold text-xs">{{ config.nom.charAt(0) }}</span>
          </div>
          <span class="font-medium text-white">{{ config.nom }}</span>
          <span class="text-white/40">·</span>
          <span>{{ config.metier }}</span>
        </div>

        <div class="flex items-center gap-4">
          <a :href="`tel:${config.telephone.replace(/\s/g, '')}`" class="hover:text-white transition-colors">
            {{ config.telephone }}
          </a>
          <span class="text-white/20">·</span>
          <span>{{ config.adresse }}</span>
        </div>

        <p>© {{ year }} {{ config.nom }} — Tous droits réservés</p>
      </div>
    </div>
  </footer>
</template>
