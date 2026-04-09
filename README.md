# 🌿 Template Portfolio Artisan

> Site vitrine haut de gamme pour artisans visuels — maçon, peintre, paysagiste.
> Stack : **Nuxt 3 + Vue 3 + TypeScript + TailwindCSS** · Zéro backend · Vercel-ready.

---

## ✨ Fonctionnalités

- **Galerie Avant/Après** avec slider drag interactif (CSS + JS vanilla, zéro lib)
- **Galerie masonry** avec lightbox fullscreen (CSS + JS vanilla)
- **Reveal au scroll** via IntersectionObserver
- **Hover zoom** sur toutes les images
- **Badges certifications** (Qualibat, Certiphyto...)
- **Formulaire de devis** avec validation
- **SEO complet** : JSON-LD LocalBusiness + ImageGallery schema
- **Responsive** mobile-first
- **Accessibilité** : focus visible, ARIA, navigation clavier

---

## 🚀 Installation & lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en développement
npm run dev
# → http://localhost:3000

# 3. Générer le site statique (pour hébergement)
npm run generate
```

---

## ⚙️ Personnalisation — config.ts

**Tout se configure dans un seul fichier : `config.ts`**

```bash
# Ouvrir et éditer
nano config.ts
```

### Informations de base

```ts
nom: "Martin Paysage",        // Votre nom/raison sociale
metier: "Paysagiste",         // Votre métier (affiché partout)
slogan: "Des espaces verts qui vous ressemblent",
telephone: "06 XX XX XX XX",
email: "contact@monsite.fr",
adresse: "Tours, Indre-et-Loire (37)",
```

### Couleur d'accent

```ts
couleurAccent: "#D97706",   // Amber (paysagiste)
// couleurAccent: "#2563EB", // Bleu (peintre)
// couleurAccent: "#7C3AED", // Violet (maçon)
// couleurAccent: "#059669", // Vert (jardinier)
```

**Après changement de couleur**, mettez aussi à jour `tailwind.config.ts` :
```ts
accent: {
  DEFAULT: "#D97706",  // ← Changer ici aussi
  ...
}
```

### Services

```ts
services: [
  {
    icone: "🌿",           // Emoji affiché
    titre: "Création de jardins",
    description: "...",
  },
  // Ajouter/supprimer des services ici
]
```

### Projets Avant/Après

```ts
projets: [
  {
    titre: "Jardin contemporain",
    localisation: "Tours (37)",
    description: "...",
    avant: "/images/projets/projet1-avant.jpg",   // ← Vos vraies photos
    apres: "/images/projets/projet1-apres.jpg",
  },
]
```

### Galerie masonry

```ts
galerie: [
  { src: "/images/galerie/photo1.jpg", alt: "Description SEO", tall: false },
  { src: "/images/galerie/photo2.jpg", alt: "Description SEO", tall: true },  // tall: true = image plus haute
]
```

### Témoignages

```ts
temoignages: [
  {
    nom: "Sophie L.",
    localisation: "Tours",
    photo: "/images/clients/sophie.jpg",
    note: 5,
    texte: "Martin a transformé notre jardin...",
  },
]
```

---

## 🖼️ Ajouter vos images

### Structure recommandée

```
public/
  images/
    hero.jpg              # Photo héro plein écran (1920×1080)
    artisan.jpg           # Votre portrait (500×600)
    projets/
      projet1-avant.jpg   # 800×600 min
      projet1-apres.jpg
      projet2-avant.jpg
      projet2-apres.jpg
      ...
    galerie/
      photo1.jpg          # Format libre, min 600px de large
      photo2.jpg
      ...
    clients/
      client1.jpg         # Portraits clients (80×80)
```

### Formats recommandés

| Image | Taille | Format |
|-------|--------|--------|
| Hero | 1920×1080 | JPG, WebP |
| Avant/Après | 800×600 | JPG, WebP |
| Galerie | 600×400 ou 600×800 | JPG, WebP |
| Portrait artisan | 500×600 | JPG, WebP |
| Photos clients | 80×80 | JPG, WebP |

### Optimisation recommandée (gratuit)

1. **Squoosh** : https://squoosh.app — Convertir en WebP + optimiser
2. **TinyPNG** : https://tinypng.com — Compression PNG/JPG

---

## 🚢 Déploiement Vercel

```bash
# 1. Installer Vercel CLI
npm i -g vercel

# 2. Déployer
vercel

# 3. Pour les mises à jour
vercel --prod
```

Ou connectez votre repo GitHub à Vercel pour un déploiement automatique à chaque push.

---

## 📧 Formulaire de contact

Le formulaire est prêt visuellement. Pour l'activer réellement, choisissez une solution :

### Option A — Formspree (gratuit, 50 soumissions/mois)

1. Créer un compte sur https://formspree.io
2. Créer un formulaire → copier votre `form id`
3. Dans `SectionContact.vue`, remplacer la simulation par :

```ts
const handleSubmit = async () => {
  if (!validate()) return
  submitting.value = true

  await fetch('https://formspree.io/f/VOTRE_ID', {
    method: 'POST',
    body: JSON.stringify(form),
    headers: { 'Content-Type': 'application/json' },
  })

  submitted.value = true
  submitting.value = false
}
```

### Option B — Netlify Forms

Si vous hébergez sur Netlify, ajoutez `data-netlify="true"` à votre `<form>`.

---

## 🎨 Changer le style

### Typographie

Dans `assets/css/main.css`, changer les polices Google Fonts :

```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap');
```

Puis dans `tailwind.config.ts` :
```ts
fontFamily: {
  sans: ["Montserrat", "system-ui", "sans-serif"],
  serif: ["Cormorant Garamond", "Georgia", "serif"],
},
```

---

## 📁 Structure du projet

```
template-portfolio/
├── app/
│   ├── components/
│   │   ├── AppHeader.vue          # Navigation sticky
│   │   ├── AppFooter.vue          # Pied de page
│   │   ├── SectionHero.vue        # Hero plein écran
│   │   ├── SectionAvantApres.vue  # Grille projets + sliders
│   │   ├── AvantApresSlider.vue   # Composant slider drag
│   │   ├── SectionGalerie.vue     # Galerie masonry + lightbox
│   │   ├── SectionServices.vue    # 4 cartes services
│   │   ├── SectionChiffres.vue    # Bande de stats
│   │   ├── SectionApropos.vue     # Portrait + valeurs + certifs
│   │   ├── SectionTemoignages.vue # 3 avis clients
│   │   └── SectionContact.vue     # Formulaire + coordonnées
│   ├── composables/
│   │   ├── useReveal.ts           # Animations au scroll
│   │   └── useLightbox.ts         # Gestion lightbox
│   ├── layouts/
│   │   └── default.vue
│   └── pages/
│       └── index.vue              # SEO + JSON-LD + assemblage
├── assets/css/
│   └── main.css                   # Styles globaux + composants
├── public/                        # Images (à ajouter)
├── config.ts                      # ← TOUT PERSONNALISER ICI
├── nuxt.config.ts
├── tailwind.config.ts
└── package.json
```

---

## 🛠️ Stack technique

| Technologie | Rôle |
|-------------|------|
| Nuxt 3 | Framework SSG Vue |
| Vue 3 | Composants réactifs |
| TypeScript | Typage fort |
| TailwindCSS | Design system |
| IntersectionObserver | Révélations au scroll |
| CSS Grid/Columns | Layout masonry |
| CSS + vanilla JS | Slider avant/après |

---

## 📞 Support

Template créé avec ❤️ pour les artisans qui méritent un site à la hauteur de leur travail.
