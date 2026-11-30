
<script setup lang="ts">
useSeoMeta({
  title: 'Graphisme & Design | Benjamin MARCO',
  description: 'Découvrez mes projets de création graphique, identité visuelle et design.'
})

const projects = [
  {
    number: '01',
    slug: 'stilart',
    title: 'STILART',
    category: 'Identité visuelle',
    context: 'Projet pédagogique · MyDigitalSchool',
    description: 'Création d’une identité de marque dédiée aux équipements et accessoires moto.',
    details: 'Logo, palette de couleurs, typographies, éléments graphiques, brandboard et moodboard.',
    software: 'Direction artistique · Branding',
    image: null,
    featured: true
  },
  {
    number: '02',
    slug: 'archipel',
    title: 'L’ARCHIPEL',
    category: 'Refonte de logo',
    description: 'Modernisation de l’identité visuelle d’une chaîne YouTube.',
    details: 'Refonte du logo d’origine en conservant ses éléments emblématiques : île, palmier et typographie circulaire. Travail de lisibilité et d’adaptation aux supports numériques.',
    software: 'Adobe Photoshop',
    image: 'https://benjidragonn.github.io/page/img/logo/archipel-modif.png',
    featured: false
  },
  {
    number: '03',
    slug: 'restaurant',
    title: 'Logo de restaurant',
    category: 'Création de logo',
    description: 'Développement d’une proposition graphique originale pour un restaurant.',
    details: 'Après une première reproduction adaptée à la demande, création d’une seconde proposition plus personnelle, inspirée de l’univers du restaurant.',
    software: 'Adobe Photoshop',
    image: 'https://benjidragonn.github.io/page/img/logo/Logo%20resto2.png',
    featured: false
  }
]
</script>

<template>
  <main class="graphic-page">
    <header class="graphic-intro">
      <p class="eyebrow">PORTFOLIO · MES RÉALISATIONS</p>
      <h1>Graphisme <span>&</span> Design.</h1>
      <p class="intro-description">
        Identités visuelles, créations graphiques et univers de marque.
        Découvrez une sélection de mes réalisations.
      </p>
      <div class="project-count">03 <span>PROJETS</span></div>
    </header>

    <section class="graphic-grid">
      <NuxtLink
        v-for="project in projects"
        :key="project.slug"
        :to="`/projects/graphisme/${project.slug}`"
        class="graphic-card"
        :class="{ featured: project.featured }"
      >
        <div class="card-image" :class="{ 'stilart-cover': !project.image }">
          <img
            v-if="project.image"
            :src="project.image"
            :alt="`Visuel du projet ${project.title}`"
          />

          <div v-else class="stilart-placeholder">
            <span class="stilart-small">MOTORCYCLE EQUIPMENT</span>
            <strong>STILART</strong>
            <span class="stilart-line"></span>
            <span class="stilart-bottom">DESIGN YOUR RIDE</span>
          </div>

          <span class="card-number">{{ project.number }}</span>
          <span class="card-arrow">↗</span>
        </div>

        <div class="card-info">
          <div>
            <p class="card-category">{{ project.category }}</p>
            <h2>{{ project.title }}</h2>
            <p v-if="project.context" class="card-context">
              {{ project.context }}
            </p>
          </div>
          <p class="card-description">{{ project.description }}</p>
        </div>
      </NuxtLink>
    </section>
  </main>
</template>

<style scoped>
.graphic-page {
  min-height: 100vh;
  padding: 125px 9% 100px;
  max-width: 1700px;
  margin: 0 auto;
}

.graphic-intro {
  position: relative;
  margin-bottom: 65px;
}

.eyebrow {
  color: var(--accent);
  font-size: 12px;
  letter-spacing: 3px;
  font-weight: 700;
  margin-bottom: 18px;
}

.graphic-intro h1 {
  font-size: clamp(42px, 6vw, 76px);
  line-height: 1.05;
  margin: 0 0 22px;
}

.graphic-intro h1 span {
  color: var(--accent);
}

.intro-description {
  max-width: 560px;
  color: var(--text-secondary);
  line-height: 1.8;
}

.project-count {
  position: absolute;
  right: 0;
  bottom: 5px;
  font-size: 32px;
  font-weight: 700;
}

.project-count span {
  display: block;
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--text-secondary);
}

.graphic-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 28px;
}

.graphic-card {
  min-width: 0;
  color: var(--text);
  text-decoration: none;
}

.graphic-card.featured {
  grid-column: 1 / -1;
}

.card-image {
  position: relative;
  height: 330px;
  overflow: hidden;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
}

.featured .card-image {
  height: 420px;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 25px;
  transition: transform .5s ease;
}

.graphic-card:hover .card-image img {
  transform: scale(1.04);
}

.card-number,
.card-arrow {
  position: absolute;
  top: 18px;
  z-index: 2;
  padding: 9px 12px;
  border-radius: 30px;
  background: var(--background);
  border: 1px solid var(--border);
}

.card-number {
  left: 18px;
  font-size: 12px;
}

.card-arrow {
  right: 18px;
  font-size: 18px;
}

.stilart-cover {
  background: linear-gradient(135deg, #101b2c, #172f49 55%, #10151f);
}

.stilart-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #e8f5ff;
}

.stilart-small,
.stilart-bottom {
  font-size: 10px;
  letter-spacing: 4px;
}

.stilart-placeholder strong {
  font-size: clamp(55px, 10vw, 110px);
  letter-spacing: 8px;
  font-weight: 800;
}

.stilart-line {
  width: 90px;
  height: 2px;
  background: #58b9ed;
  margin: 20px 0;
}

.card-info {
  padding: 20px 4px 0;
}

.card-category {
  color: var(--accent);
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 9px;
}

.card-info h2 {
  font-size: 24px;
  margin: 0 0 12px;
}

.card-description {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.7;
  max-width: 550px;
}

.card-context {
  color: var(--text-secondary);
  font-size: 11px;
  letter-spacing: 0.5px;
  margin-top: -4px;
  opacity: 0.75;
}

@media (max-width: 750px) {
  .graphic-page {
    padding: 105px 6% 70px;
  }

  .graphic-intro {
    margin-bottom: 40px;
  }

  .project-count {
    position: static;
    margin-top: 25px;
  }

  .graphic-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .graphic-card.featured {
    grid-column: auto;
  }

  .card-image,
  .featured .card-image {
    height: 280px;
  }
}
</style>
