<script setup lang="ts">
import { config } from '~/config'

const form = reactive({
  nom: '',
  telephone: '',
  email: '',
  projet: '',
  message: '',
})

const submitted = ref(false)
const submitting = ref(false)
const errors = reactive<Record<string, string>>({})

const validate = () => {
  Object.keys(errors).forEach(k => delete errors[k])
  if (!form.nom.trim()) errors.nom = 'Votre nom est requis'
  if (!form.telephone.trim() && !form.email.trim()) errors.email = 'Téléphone ou email requis'
  if (!form.message.trim()) errors.message = 'Décrivez votre projet'
  return Object.keys(errors).length === 0
}

const handleSubmit = async () => {
  if (!validate()) return
  submitting.value = true

  // Simulation d'envoi (intégrer Formspree, Netlify Forms, ou EmailJS)
  await new Promise(r => setTimeout(r, 1200))

  submitted.value = true
  submitting.value = false
}

useReveal()
</script>

<template>
  <section id="contact" class="py-section bg-creme">
    <div class="section-container">

      <!-- En-tête -->
      <div class="text-center mb-14 reveal">
        <p class="section-label mb-3">Devis gratuit</p>
        <h2 class="section-title mb-4">Parlons de votre projet</h2>
        <p class="text-neutral-600 max-w-xl mx-auto">
          Contactez-nous pour un devis gratuit et sans engagement. Nous vous répondons sous 24h.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

        <!-- Formulaire — col 3/5 -->
        <div class="lg:col-span-3 reveal">

          <!-- Succès -->
          <div
            v-if="submitted"
            class="bg-green-50 border border-green-200 p-8 text-center"
            role="alert"
            aria-live="polite"
          >
            <div class="text-3xl mb-4">✓</div>
            <h3 class="font-serif text-xl text-anthracite mb-2">Message envoyé !</h3>
            <p class="text-neutral-600 text-sm">Nous vous recontactons dans les 24h.</p>
          </div>

          <!-- Formulaire -->
          <form
            v-else
            @submit.prevent="handleSubmit"
            novalidate
            aria-label="Formulaire de demande de devis"
          >
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
              <!-- Nom -->
              <div>
                <label for="nom" class="form-label">Nom & prénom *</label>
                <input
                  id="nom"
                  v-model="form.nom"
                  type="text"
                  class="form-input"
                  :class="errors.nom && 'border-red-400'"
                  autocomplete="name"
                  :aria-invalid="!!errors.nom"
                  :aria-describedby="errors.nom ? 'nom-error' : undefined"
                />
                <p v-if="errors.nom" id="nom-error" class="text-red-500 text-xs mt-1" role="alert">{{ errors.nom }}</p>
              </div>

              <!-- Téléphone -->
              <div>
                <label for="telephone" class="form-label">Téléphone</label>
                <input
                  id="telephone"
                  v-model="form.telephone"
                  type="tel"
                  class="form-input"
                  autocomplete="tel"
                />
              </div>
            </div>

            <!-- Email -->
            <div class="mb-5">
              <label for="email" class="form-label">Email</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                class="form-input"
                :class="errors.email && 'border-red-400'"
                autocomplete="email"
                :aria-invalid="!!errors.email"
                :aria-describedby="errors.email ? 'email-error' : undefined"
              />
              <p v-if="errors.email" id="email-error" class="text-red-500 text-xs mt-1" role="alert">{{ errors.email }}</p>
            </div>

            <!-- Type de projet -->
            <div class="mb-5">
              <label for="projet" class="form-label">Type de projet</label>
              <select id="projet" v-model="form.projet" class="form-input">
                <option value="">Sélectionnez...</option>
                <option v-for="service in config.services" :key="service.titre" :value="service.titre">
                  {{ service.titre }}
                </option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            <!-- Message -->
            <div class="mb-6">
              <label for="message" class="form-label">Décrivez votre projet *</label>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                class="form-input resize-none"
                :class="errors.message && 'border-red-400'"
                placeholder="Surface, style souhaité, contraintes particulières..."
                :aria-invalid="!!errors.message"
                :aria-describedby="errors.message ? 'message-error' : undefined"
              />
              <p v-if="errors.message" id="message-error" class="text-red-500 text-xs mt-1" role="alert">{{ errors.message }}</p>
            </div>

            <button
              type="submit"
              class="btn-primary w-full justify-center"
              :disabled="submitting"
              :aria-busy="submitting"
            >
              <span v-if="submitting" class="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" aria-hidden="true" />
              {{ submitting ? 'Envoi...' : 'Envoyer ma demande' }}
            </button>

            <p class="text-xs text-neutral-400 mt-3 text-center">
              Devis gratuit et sans engagement · Réponse sous 24h
            </p>
          </form>
        </div>

        <!-- Coordonnées — col 2/5 -->
        <address class="lg:col-span-2 not-italic reveal reveal-delay-2">
          <div class="space-y-8">

            <div>
              <h3 class="font-serif text-xl text-anthracite mb-4">Coordonnées</h3>
              <div class="space-y-4">
                <a
                  :href="`tel:${config.telephone.replace(/\s/g, '')}`"
                  class="flex items-center gap-3 text-neutral-600 hover:text-accent transition-colors group"
                >
                  <span class="w-10 h-10 bg-neutral-100 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-all" aria-hidden="true">
                    📞
                  </span>
                  <span>{{ config.telephone }}</span>
                </a>

                <a
                  :href="`mailto:${config.email}`"
                  class="flex items-center gap-3 text-neutral-600 hover:text-accent transition-colors group"
                >
                  <span class="w-10 h-10 bg-neutral-100 flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-all" aria-hidden="true">
                    ✉️
                  </span>
                  <span>{{ config.email }}</span>
                </a>

                <div class="flex items-center gap-3 text-neutral-600">
                  <span class="w-10 h-10 bg-neutral-100 flex items-center justify-center shrink-0" aria-hidden="true">
                    📍
                  </span>
                  <span>{{ config.adresse }}</span>
                </div>

                <div class="flex items-center gap-3 text-neutral-600">
                  <span class="w-10 h-10 bg-neutral-100 flex items-center justify-center shrink-0" aria-hidden="true">
                    🕐
                  </span>
                  <span>{{ config.horaires }}</span>
                </div>
              </div>
            </div>

            <!-- Certifications -->
            <div>
              <h4 class="font-medium text-sm uppercase tracking-wide text-neutral-400 mb-3">Certifications</h4>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="cert in config.apropos.certifications"
                  :key="cert"
                  class="border border-accent text-accent text-xs px-3 py-1 font-medium"
                >
                  ✓ {{ cert }}
                </span>
              </div>
            </div>

            <!-- SIRET -->
            <p class="text-xs text-neutral-400">SIRET : {{ config.siret }}</p>

          </div>
        </address>
      </div>

    </div>
  </section>
</template>
