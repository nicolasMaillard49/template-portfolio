<script setup lang="ts">
import { config } from '~/config'

const isScrolled = ref(false)
const isMobileOpen = ref(false)

const navLinks = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Réalisations', href: '#realisations' },
  { label: 'Services', href: '#services' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Contact', href: '#contact' },
]

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 40
  })
})

const handleNav = (href: string) => {
  isMobileOpen.value = false
  const el = document.querySelector(href)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}
</script>

<template>
  <header
    :class="[
      'fixed top-0 inset-x-0 z-50 transition-all duration-400',
      isScrolled
        ? 'bg-creme/95 backdrop-blur-sm shadow-sm'
        : 'bg-transparent'
    ]"
  >
    <div class="section-container">
      <div class="flex items-center justify-between h-16 lg:h-20">

        <!-- Logo -->
        <a
          href="#accueil"
          @click.prevent="handleNav('#accueil')"
          class="flex items-center gap-3 group"
          aria-label="Retour à l'accueil"
        >
          <div class="w-8 h-8 bg-accent flex items-center justify-center shrink-0">
            <span class="text-white font-serif font-bold text-sm">
              {{ config.nom.charAt(0) }}
            </span>
          </div>
          <div class="leading-tight">
            <div class="font-serif font-semibold text-sm tracking-wide text-anthracite">
              {{ config.nom }}
            </div>
            <div class="text-[10px] tracking-[0.15em] uppercase text-neutral-400">
              {{ config.metier }}
            </div>
          </div>
        </a>

        <!-- Nav desktop -->
        <nav class="hidden lg:flex items-center gap-8" aria-label="Navigation principale">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            @click.prevent="handleNav(link.href)"
            class="text-xs tracking-[0.12em] uppercase font-medium text-neutral-600 hover:text-accent transition-colors duration-200"
          >
            {{ link.label }}
          </a>
          <a
            :href="`tel:${config.telephone.replace(/\s/g, '')}`"
            class="btn-primary text-[11px] py-2.5"
          >
            {{ config.telephone }}
          </a>
        </nav>

        <!-- Burger mobile -->
        <button
          @click="isMobileOpen = !isMobileOpen"
          class="lg:hidden flex flex-col gap-1.5 p-2 min-h-11 min-w-11 items-center justify-center"
          :aria-expanded="isMobileOpen"
          aria-label="Menu de navigation"
          aria-controls="mobile-menu"
        >
          <span
            :class="['block w-6 h-0.5 bg-anthracite transition-all duration-300', isMobileOpen && 'rotate-45 translate-y-2']"
          />
          <span
            :class="['block w-6 h-0.5 bg-anthracite transition-all duration-300', isMobileOpen && 'opacity-0']"
          />
          <span
            :class="['block w-6 h-0.5 bg-anthracite transition-all duration-300', isMobileOpen && '-rotate-45 -translate-y-2']"
          />
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMobileOpen"
        id="mobile-menu"
        class="lg:hidden bg-creme border-t border-neutral-200 shadow-lg"
      >
        <nav class="section-container py-6 flex flex-col gap-1" aria-label="Navigation mobile">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            @click.prevent="handleNav(link.href)"
            class="text-sm tracking-wide uppercase font-medium text-anthracite hover:text-accent py-3 border-b border-neutral-100 transition-colors"
          >
            {{ link.label }}
          </a>
          <a
            :href="`tel:${config.telephone.replace(/\s/g, '')}`"
            class="btn-primary mt-4 text-center justify-center"
          >
            {{ config.telephone }}
          </a>
        </nav>
      </div>
    </Transition>
  </header>
</template>
