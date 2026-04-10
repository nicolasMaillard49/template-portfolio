// ============================================
// CONFIG - Personnalisez votre site ici !
// ============================================

export const config = {
  // Informations de base
  nom: "Martin Paysage",
  metier: "Paysagiste",
  slogan: "Des espaces verts qui vous ressemblent",
  description: "Artisan paysagiste passionné, je crée des jardins sur mesure qui reflètent votre personnalité. Chaque espace est unique, chaque réalisation est une œuvre.",

  // Contact
  telephone: "06 XX XX XX XX",
  email: "contact@martin-paysage.fr",
  adresse: "Tours, Indre-et-Loire (37)",
  horaires: "Lun-Ven 8h-18h",

  // Réseaux sociaux (laisser vide pour masquer)
  instagram: "",
  facebook: "",

  // Design — couleur d'accent (ex: amber, vert, bleu, rouge...)
  couleurAccent: "#D97706",

  // SEO
  siteUrl: "https://martin-paysage.fr",
  siret: "123 456 789 00012",

  // Chiffres clés
  chiffres: [
    { valeur: "15", unite: "ans", label: "d'expérience" },
    { valeur: "200+", unite: "", label: "chantiers réalisés" },
    { valeur: "98%", unite: "", label: "clients satisfaits" },
    { valeur: "37", unite: "", label: "départements couverts" },
  ],

  // Services
  services: [
    {
      icone: "🌿",
      titre: "Création de jardins",
      description: "Conception et réalisation de jardins sur mesure, de A à Z. Plans, plantations, structures.",
    },
    {
      icone: "✂️",
      titre: "Entretien & taille",
      description: "Taille des haies, entretien des espaces verts, tonte et désherbage régulier.",
    },
    {
      icone: "💧",
      titre: "Arrosage automatique",
      description: "Installation de systèmes d'irrigation intelligents pour un jardin toujours vert.",
    },
    {
      icone: "🪨",
      titre: "Aménagement extérieur",
      description: "Terrasses, allées, murets en pierre naturelle. L'esthétique au service du durable.",
    },
  ],

  // Projets avant/après
  projets: [
    {
      titre: "Jardin contemporain",
      localisation: "Tours (37)",
      description: "Transformation d'une friche en jardin zen avec terrasse en bois et plantations structurées.",
      avant: "https://placehold.co/800x600/9CA3AF/FFFFFF?text=Avant+—+Friche",
      apres: "https://placehold.co/800x600/4ADE80/FFFFFF?text=Après+—+Jardin+zen",
    },
    {
      titre: "Résidence avec piscine",
      localisation: "Amboise (37)",
      description: "Création d'un espace piscine avec massifs fleuris et gazon anglais.",
      avant: "https://placehold.co/800x600/9CA3AF/FFFFFF?text=Avant+—+Pelouse+nue",
      apres: "https://placehold.co/800x600/4ADE80/FFFFFF?text=Après+—+Piscine+%26+Massifs",
    },
    {
      titre: "Cour de ferme",
      localisation: "Chinon (37)",
      description: "Réhabilitation d'une cour en espaces verts avec allée gravillonnée et haie champêtre.",
      avant: "https://placehold.co/800x600/9CA3AF/FFFFFF?text=Avant+—+Béton",
      apres: "https://placehold.co/800x600/4ADE80/FFFFFF?text=Après+—+Végétalisé",
    },
    {
      titre: "Jardin de ville",
      localisation: "Blois (41)",
      description: "Optimisation d'un petit jardin urbain avec pergola, potager surélevé et éclairage.",
      avant: "https://placehold.co/800x600/9CA3AF/FFFFFF?text=Avant+—+Abandon",
      apres: "https://placehold.co/800x600/4ADE80/FFFFFF?text=Après+—+Potager+%26+Pergola",
    },
  ],

  // Galerie masonry (12 photos)
  galerie: [
    { src: "https://placehold.co/600x800/4ADE80/FFFFFF?text=Jardin+1", alt: "Jardin contemporain Tours", tall: true },
    { src: "https://placehold.co/600x400/86EFAC/FFFFFF?text=Massif+fleuri", alt: "Massif fleuri", tall: false },
    { src: "https://placehold.co/600x400/BBF7D0/1C1C1C?text=Terrasse+bois", alt: "Terrasse en bois", tall: false },
    { src: "https://placehold.co/600x800/4ADE80/FFFFFF?text=Haie+taillée", alt: "Haie taillée", tall: true },
    { src: "https://placehold.co/600x400/86EFAC/FFFFFF?text=Allée+pierre", alt: "Allée en pierre", tall: false },
    { src: "https://placehold.co/600x400/4ADE80/FFFFFF?text=Potager", alt: "Potager surélevé", tall: false },
    { src: "https://placehold.co/600x800/BBF7D0/1C1C1C?text=Clôture+végétale", alt: "Clôture végétale", tall: true },
    { src: "https://placehold.co/600x400/4ADE80/FFFFFF?text=Bassin", alt: "Bassin ornemental", tall: false },
    { src: "https://placehold.co/600x400/86EFAC/FFFFFF?text=Pelouse+anglaise", alt: "Pelouse anglaise", tall: false },
    { src: "https://placehold.co/600x800/4ADE80/FFFFFF?text=Pergola", alt: "Pergola bois", tall: true },
    { src: "https://placehold.co/600x400/BBF7D0/1C1C1C?text=Éclairage", alt: "Éclairage jardin", tall: false },
    { src: "https://placehold.co/600x400/86EFAC/FFFFFF?text=Rocaille", alt: "Jardin de rocaille", tall: false },
  ],

  // Témoignages
  temoignages: [
    {
      nom: "Sophie L.",
      localisation: "Tours",
      photo: "https://placehold.co/80x80/D97706/FFFFFF?text=SL",
      note: 5,
      texte: "Martin a transformé notre jardin en véritable havre de paix. Son sens du détail et sa créativité sont exceptionnels. Nous recommandons sans hésiter !",
    },
    {
      nom: "Pierre & Marie D.",
      localisation: "Amboise",
      photo: "https://placehold.co/80x80/D97706/FFFFFF?text=PM",
      note: 5,
      texte: "Travail impeccable, respect des délais et du budget. Notre terrasse et nos massifs fleuris sont exactement ce qu'on imaginait, voire mieux.",
    },
    {
      nom: "Jean-Claude M.",
      localisation: "Blois",
      photo: "https://placehold.co/80x80/D97706/FFFFFF?text=JM",
      note: 5,
      texte: "Professionnel sérieux et passionné. Il a su donner vie à notre vision d'un jardin méditerranéen malgré le climat de la Loire. Bravo !",
    },
  ],

  // À propos
  apropos: {
    photo: "https://placehold.co/500x600/1C1C1C/FAFAF8?text=Photo+Artisan",
    titre: "15 ans de passion au service de votre jardin",
    texte1: "Fils de jardinier, j'ai grandi entre les sécateurs et les plants de tomates. Après une formation à l'École Nationale Supérieure du Paysage de Versailles, j'ai créé Martin Paysage en 2009.",
    texte2: "Mon approche ? Écouter, observer, puis créer. Chaque jardin est unique parce que chaque client est unique. Je travaille uniquement avec des végétaux locaux et des matériaux durables.",
    valeurs: ["Qualité artisanale", "Matériaux durables", "Conseil personnalisé", "Suivi post-chantier"],
    certifications: ["Qualibat RGE", "Certiphyto", "FFP"],
  },
}
