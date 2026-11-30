
<script setup lang="ts">
import { ref, computed } from 'vue'

useSeoMeta({
  title: 'Photographie | Portfolio',
  description: 'Photographies personnelles, séances moto et retouches photo.'
})

const activeCategory = ref('Tout')
const selectedImage = ref<string | null>(null)

const categories = [
  'Tout',
  'Photographies personnelles',
  'Séances avec photographe',
  'Retouches'
]

const personalPhotos = [
  '1000056648.jpg',
  '1000057601.jpg',
  '1000057604.jpg',
  '1000057667.jpg',
  '1000057713.jpg',
  '1000057732.jpg',
  '1000057857.jpg',
  '774513564_17888789031608074_3578842917290105566_n.jpg',
  'IMG_8718.jpg',
  'IMG_8721.jpg',
  'temp_image_4B1C2666-8EBD-4704-861A-F8F587A80288.jpg'
]

const photographerPhotos = [
  'IMG_0245.jpg',
  'IMG_0246.jpg',
  'IMG_0249.jpg',
  'IMG_0252.jpg',
  'IMG_0260.jpg',
  'IMG_0263.jpg',
  'IMG_0278.jpg',
  'IMG_0279.jpg',
  'IMG_8989.jpg',
  'IMG_9077.jpg',
  'IMG_9078.jpg',
  'IMG_9083.jpg',
  'IMG_9084.jpg',
  'IMG_9085.jpg',
  'IMG_9086.jpg',
  'IMG_9087.jpg',
  'IMG_9088.jpg',
  'IMG_9089.jpg',
  'IMG_9090.jpg',
  'IMG_9091.jpg',
  'IMG_9094.jpg',
  'IMG_9095.jpg',
  'IMG_9096.jpg',
  'IMG_9097.jpg',
  'IMG_9098.jpg',
  'IMG_9209.jpg',
  'IMG_9210.jpg',
  'IMG_9483.jpg'
]

const retouches = [
  {
    number: '01',
    title: 'Retouche photographique — 01',
    original: '1.0.jpg',
    edited: '1.1.png'
  },
  {
    number: '02',
    title: 'Retouche photographique — 02',
    original: '2.0.png',
    edited: '2.1.jpg'
  }
]

const personalPath = (filename: string) =>
  `/images/projects/photo/personnel/${filename}`

const photographerPath = (filename: string) =>
  `/images/projects/photo/photographe/${filename}`

const retouchPath = (filename: string) =>
  `/images/projects/photo/retouches/${filename}`

const totalPhotos = personalPhotos.length + photographerPhotos.length

const visiblePersonalPhotos = computed(() =>
  activeCategory.value === 'Tout' ||
  activeCategory.value === 'Photographies personnelles'
)

const visiblePhotographerPhotos = computed(() =>
  activeCategory.value === 'Tout' ||
  activeCategory.value === 'Séances avec photographe'
)

const visibleRetouches = computed(() =>
  activeCategory.value === 'Tout' ||
  activeCategory.value === 'Retouches'
)
</script>

<template>
  <main class="photo-page">

    <section class="photo-hero">
      <div class="hero-content">
        <span class="eyebrow">PORTFOLIO — PHOTOGRAPHIE</span>

        <h1>
          Capturer <span>l'instant.</span>
        </h1>

        <p>
          Un regard sur l'univers de la moto, les rencontres et les
          instants qui méritent d'être immortalisés.
        </p>

        <div class="hero-meta">
          <span>PHOTOGRAPHIE</span>
          <span class="meta-dot"></span>
          <span>UNIVERS MOTO</span>
          <span class="meta-dot"></span>
          <span>RETOUCHE</span>
        </div>
      </div>

      <div class="hero-decoration">01</div>
    </section>

    <section class="gallery-section">

      <div class="section-heading">
        <div>
          <span class="eyebrow">SÉLECTION VISUELLE</span>
          <h2>Mon univers <span>photographique</span></h2>
        </div>

        <p class="photo-count">
          {{ totalPhotos }} photographies · 2 retouches
        </p>
      </div>

      <div class="filters">
        <button
          v-for="category in categories"
          :key="category"
          :class="{ active: activeCategory === category }"
          @click="activeCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <!-- PHOTOGRAPHIES PERSONNELLES -->
      <section
        v-if="visiblePersonalPhotos"
        class="gallery-category"
      >
        <div class="category-heading">
          <div>
            <span class="category-number">01 / PHOTOGRAPHIE</span>
            <h3>Mes photographies</h3>
            <p>
              Des clichés personnels autour de la moto,
              des balades et des moments capturés sur la route.
            </p>
          </div>

          <span class="category-count">
            {{ personalPhotos.length }} photos
          </span>
        </div>

        <div class="photo-grid">
          <button
            v-for="(photo, index) in personalPhotos"
            :key="photo"
            class="photo-card"
            @click="selectedImage = personalPath(photo)"
          >
            <img
              :src="personalPath(photo)"
              :alt="`Photographie personnelle ${index + 1}`"
              loading="lazy"
            />

            <span class="photo-overlay">
              <span class="photo-info">
                <small>PHOTOGRAPHIE PERSONNELLE</small>
                <strong>Instant capturé</strong>
              </span>
              <span class="zoom-icon">↗</span>
            </span>
          </button>
        </div>
      </section>

      <!-- PHOTOGRAPHIES AVEC PHOTOGRAPHE -->
      <section
        v-if="visiblePhotographerPhotos"
        class="gallery-category"
      >
        <div class="category-heading">
          <div>
            <span class="category-number">02 / SÉANCE PHOTO</span>
            <h3>Regards croisés</h3>
            <p>
              Une sélection de photographies réalisées lors de séances
              avec une photographe, autour de mon univers moto.
            </p>
          </div>

          <span class="category-count">
            {{ photographerPhotos.length }} photos
          </span>
        </div>

        <div class="photo-grid">
          <button
            v-for="(photo, index) in photographerPhotos"
            :key="photo"
            class="photo-card"
            @click="selectedImage = photographerPath(photo)"
          >
            <img
              :src="photographerPath(photo)"
              :alt="`Photographie de séance ${index + 1}`"
              loading="lazy"
            />

            <span class="photo-overlay">
              <span class="photo-info">
                <small>SÉANCE PHOTOGRAPHIQUE</small>
                <strong>Univers moto</strong>
              </span>
              <span class="zoom-icon">↗</span>
            </span>
          </button>
        </div>

        <p class="photo-credit">
          Photographies réalisées avec une photographe.
          Crédit photographique à compléter.
        </p>
      </section>

      <!-- RETOUCHES -->
      <section
        v-if="visibleRetouches"
        class="gallery-category retouch-section"
      >
        <div class="category-heading">
          <div>
            <span class="category-number">03 / POST-PRODUCTION</span>
            <h3>Avant / Après</h3>
            <p>
              Comparaison entre les photographies originales
              et leur version retouchée.
            </p>
          </div>

          <span class="category-count">2 retouches</span>
        </div>

        <div class="retouch-grid">
          <article
            v-for="retouch in retouches"
            :key="retouch.number"
            class="retouch-card"
          >
            <div class="retouch-title">
              <span>{{ retouch.number }}</span>
              <h4>{{ retouch.title }}</h4>
            </div>

            <div class="comparison-grid">
              <button
                class="comparison-image"
                @click="selectedImage = retouchPath(retouch.original)"
              >
                <img
                  :src="retouchPath(retouch.original)"
                  alt="Photographie originale"
                  loading="lazy"
                />
                <span class="image-label">ORIGINALE</span>
              </button>

              <button
                class="comparison-image"
                @click="selectedImage = retouchPath(retouch.edited)"
              >
                <img
                  :src="retouchPath(retouch.edited)"
                  alt="Photographie retouchée"
                  loading="lazy"
                />
                <span class="image-label edited-label">RETOUCHÉE</span>
              </button>
            </div>
          </article>
        </div>
      </section>

    </section>

    <section class="photo-footer">
      <span class="eyebrow">À TRAVERS MON OBJECTIF</span>

      <h2>
        Chaque image raconte <span>une histoire.</span>
      </h2>

      <p>
        Photographie, composition et retouche :
        une exploration visuelle autour d'un univers qui me passionne.
      </p>
    </section>

    <!-- AGRANDISSEMENT DES IMAGES -->
    <Transition name="lightbox">
      <div
        v-if="selectedImage"
        class="lightbox"
        @click.self="selectedImage = null"
      >
        <button
          class="lightbox-close"
          aria-label="Fermer l'image"
          @click="selectedImage = null"
        >
          ×
        </button>

        <img
          :src="selectedImage"
          alt="Photographie agrandie"
        />
      </div>
    </Transition>

  </main>
</template>

<style scoped>
.photo-page {
  min-height: 100vh;
  padding: 0 7% 100px;
  color: var(--text-primary);
  overflow: hidden;
}

.photo-hero {
  position: relative;
  min-height: 440px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--border-color);
  overflow: hidden;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 720px;
  padding: 80px 0;
}

.eyebrow {
  display: inline-block;
  color: #9b83ff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  margin-bottom: 22px;
}

.photo-hero h1 {
  font-size: clamp(48px, 7vw, 86px);
  line-height: 1.05;
  letter-spacing: -4px;
  margin: 0 0 25px;
}

.photo-hero h1 span,
.section-heading h2 span,
.photo-footer h2 span {
  color: #9275ff;
}

.photo-hero p,
.photo-footer p {
  max-width: 560px;
  color: var(--text-secondary);
  font-size: 16px;
  line-height: 1.8;
}

.hero-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 35px;
  font-size: 10px;
  letter-spacing: 1.5px;
  color: var(--text-secondary);
}

.meta-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #9275ff;
}

.hero-decoration {
  position: absolute;
  right: 4%;
  bottom: -75px;
  font-size: clamp(180px, 30vw, 360px);
  font-weight: 800;
  color: var(--text-primary);
  opacity: 0.035;
  line-height: 1;
  pointer-events: none;
}

.gallery-section {
  padding: 85px 0 50px;
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 35px;
}

.section-heading h2,
.photo-footer h2 {
  font-size: clamp(30px, 4vw, 48px);
  letter-spacing: -1.5px;
  margin: 0;
}

.photo-count,
.category-count {
  color: var(--text-secondary);
  font-size: 13px;
  white-space: nowrap;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 65px;
}

.filters button {
  border: 1px solid var(--border-color);
  border-radius: 30px;
  padding: 11px 18px;
  background: transparent;
  color: var(--text-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: 0.25s ease;
}

.filters button:hover,
.filters button.active {
  color: white;
  border-color: #8062ed;
  background: linear-gradient(110deg, #7555d9, #4166c9);
}

.gallery-category {
  margin-bottom: 85px;
}

.category-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 25px;
}

.category-number {
  color: #9b83ff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.category-heading h3 {
  font-size: clamp(26px, 3vw, 36px);
  margin: 10px 0;
  letter-spacing: -1px;
}

.category-heading p {
  max-width: 570px;
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.7;
  margin: 0;
}

.photo-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}

.photo-card {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  padding: 0;
  border: 1px solid var(--border-color);
  border-radius: 14px;
  overflow: hidden;
  background: var(--surface-color, #171722);
  cursor: pointer;
  text-align: left;
}

.photo-card img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.photo-card:hover img {
  transform: scale(1.06);
}

.photo-overlay {
  position: absolute;
  inset: 35% 0 0;
  display: flex;
  align-items: end;
  justify-content: space-between;
  padding: 20px;
  color: white;
  background: linear-gradient(transparent, rgba(5, 5, 12, 0.85));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.photo-card:hover .photo-overlay {
  opacity: 1;
}

.photo-info {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.photo-info small {
  color: #c0aaff;
  font-size: 10px;
  letter-spacing: 1px;
}

.photo-info strong {
  font-size: 16px;
}

.zoom-icon {
  font-size: 24px;
}

.photo-credit {
  margin-top: 20px;
  color: var(--text-secondary);
  font-size: 12px;
  font-style: italic;
}

.retouch-section {
  padding-top: 10px;
}

.retouch-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 25px;
}

.retouch-card {
  padding: 18px;
  border: 1px solid var(--border-color);
  border-radius: 16px;
  background: var(--surface-color, rgba(120, 120, 150, 0.04));
}

.retouch-title {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-bottom: 18px;
}

.retouch-title > span {
  color: #9b83ff;
  font-size: 12px;
  font-weight: 700;
}

.retouch-title h4 {
  font-size: 15px;
  margin: 0;
}

.comparison-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.comparison-image {
  position: relative;
  padding: 0;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1px solid var(--border-color);
  border-radius: 10px;
  background: #111;
  cursor: pointer;
}

.comparison-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.comparison-image:hover img {
  transform: scale(1.04);
}

.image-label {
  position: absolute;
  left: 10px;
  bottom: 10px;
  padding: 7px 10px;
  border-radius: 5px;
  background: rgba(10, 10, 18, 0.8);
  color: white;
  font-size: 9px;
  letter-spacing: 1px;
}

.edited-label {
  background: linear-gradient(110deg, #7555d9, #4166c9);
}

.photo-footer {
  padding: 90px 0 30px;
  border-top: 1px solid var(--border-color);
  text-align: center;
}

.photo-footer p {
  margin: 20px auto 0;
}

.lightbox {
  position: fixed;
  z-index: 1000;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 50px;
  background: rgba(5, 5, 10, 0.94);
  backdrop-filter: blur(12px);
}

.lightbox img {
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 8px;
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

@media (max-width: 850px) {
  .photo-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .retouch-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 550px) {
  .photo-page {
    padding: 0 5% 70px;
  }

  .photo-hero {
    min-height: 380px;
  }

  .photo-hero h1 {
    letter-spacing: -2px;
  }

  .section-heading,
  .category-heading {
    align-items: start;
    flex-direction: column;
  }

  .photo-grid {
    grid-template-columns: 1fr;
  }

  .photo-overlay {
    opacity: 1;
  }

  .lightbox {
    padding: 15px;
  }
}
</style>
