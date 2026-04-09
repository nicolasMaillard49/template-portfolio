<script setup lang="ts">
import { config } from '~/config'

// SEO + JSON-LD
useHead({
  title: `${config.nom} — ${config.metier} | ${config.adresse}`,
  meta: [
    {
      name: 'description',
      content: `${config.nom}, ${config.metier} professionnel à ${config.adresse}. ${config.slogan}. ${config.chiffres[0].valeur} ${config.chiffres[0].unite} ${config.chiffres[0].label}. Devis gratuit.`,
    },
    { name: 'robots', content: 'index, follow' },
    // Open Graph
    { property: 'og:title', content: `${config.nom} — ${config.metier}` },
    { property: 'og:description', content: config.slogan },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: config.siteUrl },
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: `${config.nom} — ${config.metier}` },
    { name: 'twitter:description', content: config.slogan },
  ],
  link: [
    { rel: 'canonical', href: config.siteUrl },
  ],
  script: [
    // JSON-LD LocalBusiness
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: config.nom,
        description: config.slogan,
        url: config.siteUrl,
        telephone: config.telephone,
        email: config.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: config.adresse,
          addressCountry: 'FR',
        },
        openingHours: 'Mo-Fr 08:00-18:00',
        priceRange: '€€',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services de ' + config.metier,
          itemListElement: config.services.map((s, i) => ({
            '@type': 'Offer',
            position: i + 1,
            name: s.titre,
            description: s.description,
          })),
        },
      }),
    },
    // JSON-LD Portfolio/ImageGallery
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ImageGallery',
        name: `Portfolio ${config.metier} — ${config.nom}`,
        description: `Galerie de réalisations de ${config.nom}`,
        image: config.galerie.map(item => ({
          '@type': 'ImageObject',
          url: item.src,
          name: item.alt,
          description: item.alt,
        })),
      }),
    },
  ],
})
</script>

<template>
  <div>
    <SectionHero />
    <SectionAvantApres />
    <SectionGalerie />
    <SectionServices />
    <SectionChiffres />
    <SectionApropos />
    <SectionTemoignages />
    <SectionContact />
  </div>
</template>
