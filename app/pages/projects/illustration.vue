
<script setup lang="ts">
import { computed, ref } from 'vue'

type Category = 'dessin' | 'graphisme' | 'commande'

type Artwork = {
  title: string
  category: Category
  image: string
  description: string
  originalImage?: string
  finalImage?: string
}

const filters = [
  { label: 'Toutes les créations', value: 'all' },
  { label: 'Dessins & personnages', value: 'dessin' },
  { label: 'Illustrations graphiques', value: 'graphisme' },
  { label: 'Réalisation sur commande', value: 'commande' }
]

const activeFilter = ref('all')
const selectedArtwork = ref<Artwork | null>(null)

const artworks: Artwork[] = [
  // Dessins de personnages
  {
    title: 'Évoli',
    category: 'dessin',
    image: '/images/projects/illustration/img-dessin/evoli.png',
    description: 'Dessin de personnage réalisé sur papier.'
  },
  {
    title: 'Krokmou',
    category: 'dessin',
    image: '/images/projects/illustration/img-dessin/krokmou.png',
    description: 'Dessin de personnage réalisé sur papier.'
  },
  {
    title: 'Pikachu',
    category: 'dessin',
    image: '/images/projects/illustration/img-dessin/pikachu.png',
    description: 'Dessin de personnage réalisé sur papier.'
  },
  {
    title: 'Renard',
    category: 'dessin',
    image: '/images/projects/illustration/img-dessin/renard.png',
    description: 'Illustration d’un renard réalisée sur papier.'
  },
  {
    title: 'Sarvente',
    category: 'dessin',
    image: '/images/projects/illustration/img-dessin/sarvente.png',
    description: 'Dessin de personnage réalisé sur papier.'
  },
  {
    title: 'Vanitas',
    category: 'dessin',
    image: '/images/projects/illustration/img-dessin/vanitas.png',
    description: 'Portrait dessiné sur papier.'
  },

  // Illustrations graphiques
  {
    title: 'Trois chats',
    category: 'graphisme',
    image: '/images/projects/illustration/img-graph/3 chats.png',
    description: 'Création graphique autour de trois personnages félins.'
  },
  {
    title: 'Chauve-souris',
    category: 'graphisme',
    image: '/images/projects/illustration/img-graph/Batte.png',
    description: 'Illustration graphique stylisée.'
  },
  {
    title: 'Casquette',
    category: 'graphisme',
    image: '/images/projects/illustration/img-graph/Casquette.png',
    description: 'Création graphique représentant une casquette.'
  },
  {
    title: 'Cœur brisé',
    category: 'graphisme',
    image: '/images/projects/illustration/img-graph/Coeur brisé sf.png',
    description: 'Illustration graphique autour du thème du cœur brisé.'
  },
  {
    title: 'Dragon',
    category: 'graphisme',
    image: '/images/projects/illustration/img-graph/dragon.png',
    description: 'Illustration numérique d’un dragon.'
  },
  {
    title: 'Loup',
    category: 'graphisme',
    image: '/images/projects/illustration/img-graph/loup emote.png',
    description: 'Création d’une emote représentant un loup.'
  },

  // Réalisation personnalisée : les deux images forment un seul projet
  {
    title: 'Illustration personnalisée – Coq',
    category: 'commande',
    image: '/images/projects/illustration/img-graph/coq.png',
    originalImage: '/images/projects/illustration/img-graph/coqref.png',
    finalImage: '/images/projects/illustration/img-graph/coq.png',
    description: 'Réalisation sur commande : à partir du visuel d’origine représentant le coq sans son corps, création de la version finale complétée.'
  }
]

const filteredArtworks = computed(() => {
  if (activeFilter.value === 'all') return artworks
  return artworks.filter(artwork => artwork.category === activeFilter.value)
})

function openArtwork(artwork: Artwork) {
  selectedArtwork.value = artwork
}

function closeArtwork() {
  selectedArtwork.value = null
}

useSeoMeta({
  title: 'Illustration & Dessin | Benjamin MARCO',
  description: 'Dessins, illustrations graphiques et créations personnalisées.'
})
</script>

<template>
  <main class="illustration-page">

    <header class="page-header">
      <NuxtLink to="/projects" class="back-link">
        ← Retour aux projets
      </NuxtLink>

      <p class="eyebrow">PORTFOLIO / CRÉATIONS VISUELLES</p>

      <h1>
        Illustration <span>&</span><br />
        Dessin<span class="accent">.</span>
      </h1>

      <p class="intro">
        Un espace dédié au dessin, à l’illustration et à l’expérimentation
        graphique. Des créations personnelles aux réalisations personnalisées.
      </p>
    </header>

    <section class="gallery-section">

      <div class="gallery-heading">
        <div>
          <p class="section-label">MES CRÉATIONS</p>
          <h2>Explorer mon univers visuel</h2>
        </div>

        <span class="artwork-count">
          {{ filteredArtworks.length }} créations
        </span>
      </div>

      <nav class="filters" aria-label="Filtrer les créations">
        <button
          v-for="filter in filters"
          :key="filter.value"
          :class="{ active: activeFilter === filter.value }"
          @click="activeFilter = filter.value"
        >
          {{ filter.label }}
        </button>
      </nav>

      <div class="artwork-grid">
        <button
          v-for="artwork in filteredArtworks"
          :key="artwork.image"
          class="artwork-card"
          @click="openArtwork(artwork)"
        >
          <div class="artwork-image">
            <img :src="artwork.image" :alt="artwork.title" loading="lazy" />
            <span class="zoom-icon">↗</span>
          </div>

          <div class="artwork-info">
            <div>
              <h3>{{ artwork.title }}</h3>
              <p v-if="artwork.category === 'dessin'">Dessin & personnage</p>
              <p v-else-if="artwork.category === 'graphisme'">Illustration graphique</p>
              <p v-else>Réalisation sur commande</p>
            </div>
            <span class="card-arrow">↗</span>
          </div>
        </button>
      </div>

    </section>

    <section class="closing-section">
      <p class="section-label">EXPLORATION & CRÉATIVITÉ</p>
      <h2>Chaque création raconte<br />une histoire<span>.</span></h2>
      <p>
        Du dessin traditionnel à la création numérique, chaque projet
        est une nouvelle occasion d’explorer des formes et des univers.
      </p>
    </section>

    <!-- Affichage agrandi -->
    <Transition name="lightbox">
      <div
        v-if="selectedArtwork"
        class="lightbox"
        @click="closeArtwork"
        @keydown.esc="closeArtwork"
      >
        <button
          class="lightbox-close"
          aria-label="Fermer"
          @click="closeArtwork"
        >
          ×
        </button>

        <div class="lightbox-content" @click.stop>
          <template v-if="selectedArtwork.originalImage && selectedArtwork.finalImage">
            <div class="coq-comparison">
              <figure>
                <img
                  :src="selectedArtwork.originalImage"
                  alt="Visuel d’origine du coq, sans le corps"
                />
                <figcaption>Visuel d’origine</figcaption>
              </figure>
              <figure>
                <img
                  :src="selectedArtwork.finalImage"
                  alt="Illustration finale du coq avec son corps"
                />
                <figcaption>Réalisation finale</figcaption>
              </figure>
            </div>
          </template>
          <img
            v-else
            :src="selectedArtwork.image"
            :alt="selectedArtwork.title"
          />

          <div class="lightbox-caption">
            <h2>{{ selectedArtwork.title }}</h2>
            <p>{{ selectedArtwork.description }}</p>
          </div>
        </div>
      </div>
    </Transition>

  </main>
</template>

<style scoped>
.illustration-page {
  min-height: 100vh;
  padding: 125px 8% 100px;
  max-width: 1500px;
  margin: 0 auto;
  color: var(--text-primary);
}

.page-header {
  max-width: 850px;
  margin-bottom: 110px;
}

.back-link {
  display: inline-block;
  margin-bottom: 65px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.back-link:hover {
  color: var(--accent);
}

.eyebrow,
.section-label {
  color: var(--accent);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
}

.page-header h1 {
  font-size: clamp(55px, 8vw, 100px);
  line-height: 0.98;
  letter-spacing: -5px;
  margin: 25px 0;
  font-weight: 800;
}

.page-header h1 > span {
  color: var(--text-secondary);
}

.page-header h1 .accent {
  color: var(--accent);
}

.intro {
  max-width: 600px;
  color: var(--text-secondary);
  font-size: 16px;
  line-height: 1.8;
  margin-top: 30px;
}

.gallery-section {
  margin-bottom: 130px;
}

.gallery-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
  margin-bottom: 35px;
}

.gallery-heading h2 {
  font-size: clamp(25px, 4vw, 38px);
  margin-top: 12px;
}

.artwork-count {
  color: var(--text-secondary);
  font-size: 13px;
  white-space: nowrap;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 35px;
}

.filters button {
  border: 1px solid var(--border-color);
  background: transparent;
  color: var(--text-secondary);
  padding: 11px 17px;
  border-radius: 30px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.filters button:hover,
.filters button.active {
  color: var(--text-primary);
  border-color: var(--accent);
  background: var(--accent-soft);
}

.artwork-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
}

.artwork-card {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.artwork-image {
  position: relative;
  height: 330px;
  overflow: hidden;
  border-radius: 13px;
  background: var(--surface);
  border: 1px solid var(--border-color);
}

.artwork-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 12px;
  transition: transform 0.5s ease;
}

.artwork-card:hover .artwork-image img {
  transform: scale(1.045);
}

.zoom-icon {
  position: absolute;
  right: 15px;
  top: 15px;
  width: 35px;
  height: 35px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--accent);
  color: white;
  opacity: 0;
  transform: translateY(5px);
  transition: all 0.3s ease;
}

.artwork-card:hover .zoom-icon {
  opacity: 1;
  transform: translateY(0);
}

.artwork-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 17px 2px;
}

.artwork-info h3 {
  font-size: 16px;
  font-weight: 650;
  margin-bottom: 6px;
}

.artwork-info p {
  color: var(--text-secondary);
  font-size: 12px;
}

.card-arrow {
  color: var(--accent);
  font-size: 20px;
}

.closing-section {
  border-top: 1px solid var(--border-color);
  padding-top: 65px;
  max-width: 700px;
}

.closing-section h2 {
  font-size: clamp(35px, 5vw, 55px);
  line-height: 1.1;
  margin: 20px 0;
  letter-spacing: -2px;
}

.closing-section h2 span {
  color: var(--accent);
}

.closing-section > p:last-child {
  color: var(--text-secondary);
  line-height: 1.8;
  max-width: 550px;
}

/* Lightbox */

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: rgba(0, 0, 0, 0.92);
  backdrop-filter: blur(12px);
}

.lightbox-content {
  max-width: 1000px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lightbox-content img {
  max-width: 100%;
  max-height: 72vh;
  object-fit: contain;
  border-radius: 8px;
}

.coq-comparison {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  width: min(1100px, 90vw);
  align-items: start;
}

.coq-comparison figure {
  margin: 0;
  text-align: center;
}

.coq-comparison img {
  width: 100%;
  max-height: 65vh;
  object-fit: contain;
  border-radius: 8px;
}

.coq-comparison figcaption {
  color: #ffffff;
  font-size: 13px;
  margin-top: 12px;
}

.lightbox-caption {
  text-align: center;
  color: white;
  margin-top: 20px;
}

.lightbox-caption h2 {
  font-size: 22px;
  margin-bottom: 8px;
}

.lightbox-caption p {
  color: #c5c5c5;
  font-size: 14px;
}

.lightbox-close {
  position: absolute;
  top: 25px;
  right: 35px;
  border: 0;
  background: transparent;
  color: white;
  font-size: 42px;
  cursor: pointer;
}

.lightbox-enter-active,
.lightbox-leave-active {
  transition: opacity 0.25s ease;
}

.lightbox-enter-from,
.lightbox-leave-to {
  opacity: 0;
}

/* Tablette */

@media (max-width: 900px) {
  .artwork-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }

  .artwork-image {
    height: 300px;
  }
}

/* Mobile */

@media (max-width: 600px) {
  .illustration-page {
    padding: 105px 6% 70px;
  }

  .page-header {
    margin-bottom: 75px;
  }

  .page-header h1 {
    letter-spacing: -3px;
  }

  .gallery-heading {
    align-items: start;
    flex-direction: column;
  }

  .artwork-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .artwork-image {
    height: 320px;
  }

  .filters {
    gap: 8px;
  }

  .filters button {
    padding: 9px 13px;
    font-size: 12px;
  }

  .lightbox {
    padding: 20px;
  }

  .lightbox-close {
    top: 12px;
    right: 18px;
  }

  .coq-comparison {
    grid-template-columns: 1fr;
    gap: 18px;
    max-height: 75vh;
    overflow-y: auto;
  }

  .coq-comparison img {
    max-height: 42vh;
  }
}
</style>
