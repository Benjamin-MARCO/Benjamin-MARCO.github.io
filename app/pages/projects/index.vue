
<script setup lang="ts">
const categories = [
  {
    number: '01',
    title: 'Graphisme & Design',
    description: 'Identités visuelles, créations graphiques, affiches et directions artistiques.',
    path: '/projects/graphisme',
    keyword: 'VISUAL DESIGN',
    style: 'graphic'
  },
  {
    number: '02',
    title: 'Communication & Marketing',
    description: 'Stratégies de communication, branding, storytelling et réseaux sociaux.',
    path: '/projects/communication',
    keyword: 'BRAND STRATEGY',
    style: 'communication'
  },
  {
    number: '03',
    title: 'Photographie',
    description: 'Photographies, retouches et compositions autour de différents univers.',
    path: '/projects/photo',
    keyword: 'PHOTOGRAPHY',
    style: 'photo'
  },
  {
    number: '04',
    title: 'Webdesign & Digital',
    description: 'Interfaces web, expériences numériques et projets digitaux.',
    path: '/projects/webdesign',
    keyword: 'DIGITAL EXPERIENCE',
    style: 'web'
  },
  {
    number: '05',
    title: 'Vidéo & Motion Design',
    description: 'Montage vidéo, animation graphique et contenus audiovisuels.',
    path: '/projects/video',
    keyword: 'MOTION & VIDEO',
    style: 'video'
  },
  {
    number: '06',
    title: 'Illustration & Dessin',
    description: 'Illustrations numériques, dessins traditionnels et créations personnelles.',
    path: '/projects/illustration',
    keyword: 'DIGITAL ART',
    style: 'illustration'
  }
]
</script>

<template>
  <section class="projects-page">
    <div class="projects-intro">
      <p class="section-label">MON UNIVERS CRÉATIF · 2026</p>

      <h1>
        Mes <span class="gradient-text">projets.</span>
      </h1>

      <p class="intro-description">
        Découvrez une sélection de mes réalisations, de mes expérimentations
        et de mes projets autour du design, de la communication et du digital.
      </p>
    </div>

    <div class="categories-heading reveal">
      <h2>Explorer mes univers</h2>
      <span>06 CATÉGORIES</span>
    </div>

    <div class="categories-grid">
      <NuxtLink
        v-for="category in categories"
        :key="category.number"
        :to="category.path"
        class="category-card reveal"
        :class="category.style"
      >
        <div class="card-top">
          <span class="category-number">{{ category.number }}</span>
          <span class="card-arrow">↗</span>
        </div>

        <div class="card-visual">
          <div class="visual-shape"></div>
          <span>{{ category.keyword }}</span>
        </div>

        <div class="card-content">
          <h3>{{ category.title }}</h3>
          <p>{{ category.description }}</p>
          <span class="discover-link">
            DÉCOUVRIR <span>→</span>
          </span>
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.projects-page {
  padding: 90px 9% 110px;
  max-width: 1600px;
  margin: 2em auto 0;
}

.projects-intro {
  max-width: 700px;
  margin-bottom: 85px;
}

.section-label {
  color: var(--color-purple-light);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 4px;
  margin-bottom: 24px;
}

h1 {
  font-size: clamp(48px, 7vw, 82px);
  letter-spacing: -3px;
  margin-bottom: 22px;
}

.intro-description {
  color: var(--muted);
  font-size: 16px;
  line-height: 1.9;
  max-width: 600px;
}

.categories-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 25px;
}

.categories-heading h2 {
  font-size: 22px;
}

.categories-heading > span {
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 3px;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

/* CARTES */
.category-card {
  min-height: 350px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-radius: 18px;
  border: 1px solid var(--border);
  background:
    radial-gradient(circle at 80% 25%, rgba(120, 43, 255, 0.12), transparent 45%),
    var(--surface);
  color: var(--text);
  text-decoration: none;
  transition:
    transform 0.4s ease,
    border-color 0.4s ease,
    box-shadow 0.4s ease;
}

.category-card::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  opacity: 0;
  background: linear-gradient(
    135deg,
    rgba(120, 43, 255, 0.12),
    transparent 55%,
    rgba(23, 107, 255, 0.10)
  );
  transition: opacity 0.4s ease;
}

.category-card:hover {
  transform: translateY(-7px);
  border-color: var(--color-purple);
  box-shadow: 0 20px 55px rgba(120, 43, 255, 0.16);
}

.category-card:hover::before {
  opacity: 1;
}

/* HAUT DE CARTE */
.card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  z-index: 3;
}

.category-number {
  color: var(--color-purple-light);
  font-size: 12px;
  letter-spacing: 3px;
}

.card-arrow {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 50%;
  font-size: 20px;
  transition: 0.3s ease;
}

.category-card:hover .card-arrow {
  color: white;
  background: var(--color-purple);
  border-color: var(--color-purple);
  transform: rotate(45deg);
}

/* VISUELS ABSTRAITS */
.card-visual {
  position: absolute;
  top: 15px;
  right: 15px;
  width: 52%;
  height: 65%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  pointer-events: none;
}

.card-visual::before {
  content: '';
  position: absolute;
  width: 170px;
  height: 170px;
  border-radius: 50%;
  filter: blur(85px);
  opacity: 0.20;
  transition: 0.5s ease;
}

.category-card:hover .card-visual::before {
  opacity: 0.38;
  transform: scale(1.3);
}

.visual-shape {
  position: relative;
  width: 145px;
  height: 145px;
  border-radius: 32%;
  background: linear-gradient(135deg, #B66BFF, #176BFF);
  box-shadow:
    inset -12px -12px 30px rgba(0, 0, 0, 0.25),
    inset 8px 8px 25px rgba(255, 255, 255, 0.25),
    0 0 45px rgba(120, 43, 255, 0.25);
  transform: rotate(-25deg);
  transition: transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.category-card:hover .visual-shape {
  transform: rotate(0deg) scale(1.12);
}

.card-visual > span {
  position: absolute;
  z-index: 2;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 3px;
  color: white;
  text-align: center;
}

/* GRAPHISME */
.graphic .visual-shape {
  border-radius: 28% 50% 35% 50%;
  background: linear-gradient(145deg, #B66BFF, #782BFF 55%, #176BFF);
}

/* COMMUNICATION */
.communication .visual-shape {
  width: 155px;
  height: 155px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 25%, #D8B5FF, #782BFF 45%, #176BFF);
}

/* PHOTOGRAPHIE */
.photo .visual-shape {
  width: 145px;
  height: 145px;
  border-radius: 50% 50% 12% 50%;
  background: linear-gradient(135deg, #176BFF, #11111B);
  box-shadow:
    inset 0 0 25px rgba(255, 255, 255, 0.25),
    0 0 50px rgba(23, 107, 255, 0.3);
}

/* WEBDESIGN */
.web .visual-shape {
  width: 150px;
  height: 115px;
  border-radius: 16px;
  transform: rotate(12deg);
  background: linear-gradient(135deg, #782BFF, #176BFF);
  box-shadow:
    inset 0 0 20px rgba(255, 255, 255, 0.2),
    0 0 40px rgba(23, 107, 255, 0.3);
}

/* VIDÉO */
.video .visual-shape {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: conic-gradient(
    from 45deg,
    #176BFF,
    #B66BFF,
    #782BFF,
    #176BFF
  );
}

/* ILLUSTRATION */
.illustration .visual-shape {
  width: 145px;
  height: 145px;
  border-radius: 35% 65% 60% 40%;
  background: linear-gradient(135deg, #B66BFF, #782BFF 50%, #176BFF);
  box-shadow:
    inset 0 0 25px rgba(255, 255, 255, 0.2),
    0 0 45px rgba(182, 107, 255, 0.3);
}

/* CONTENU */
.card-content {
  position: relative;
  z-index: 3;
  max-width: 85%;
  margin-top: auto;
}

.card-content h3 {
  font-size: clamp(20px, 2vw, 26px);
  margin-bottom: 12px;
}

.card-content p {
  max-width: 380px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.7;
  margin-bottom: 22px;
}

.discover-link {
  color: var(--color-purple-light);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.discover-link span {
  display: inline-block;
  margin-left: 7px;
  transition: transform 0.3s ease;
}

.category-card:hover .discover-link span {
  transform: translateX(6px);
}

/* ACCESSIBILITÉ */
@media (prefers-reduced-motion: reduce) {
  .category-card,
  .visual-shape,
  .card-arrow,
  .discover-link span {
    transition: none;
  }
}

/* TABLETTES ET MOBILES */
@media (max-width: 750px) {
  .projects-page {
    padding: 65px 6% 80px;
    margin-top: 0;
  }

  .projects-intro {
    margin-bottom: 55px;
  }

  .categories-grid {
    grid-template-columns: 1fr;
  }

  .category-card {
    min-height: 310px;
  }
}

@media (max-width: 450px) {
  .categories-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .category-card {
    padding: 22px;
  }

  .card-content {
    max-width: 100%;
  }

  .card-visual {
    width: 55%;
    right: 5px;
  }

  .visual-shape {
    width: 115px;
    height: 115px;
  }
}
</style>
