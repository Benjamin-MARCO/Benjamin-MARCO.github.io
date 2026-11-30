
<script setup lang="ts">
useSeoMeta({
  title: 'Communication & Marketing | Benjamin MARCO',
  description: 'Découvrez mes projets de communication, storytelling, marketing et création de contenus.'
})

const projects = [
  {
    number: '01',
    slug: 'reboot',
    title: 'RE-BOOT',
    category: 'Storytelling & réseaux sociaux',
    description: 'Création d’un contenu Instagram pour présenter une marque de chaussures engagée dans une démarche plus responsable.',
    details: 'Storytelling, rédaction publicitaire et création d’un post Instagram.',
    image: '/images/projects/communication/reboot-instagram.png'
  },
  {
    number: '02',
    slug: 'nomad',
    title: 'NOMAD',
    category: 'Marketing & communication digitale',
    description: 'Conception d’un univers de vente pour le sac de randonnée Stratos 20, entre présentation e-commerce et communication sur Instagram.',
    details: 'Maquette de site e-commerce, présentation produit et création d’un post Instagram.',
    image: '/images/projects/communication/nomad-site.png'
  }
]
</script>

<template>
  <main class="communication-page">
    <header class="communication-intro">
      <p class="eyebrow">PORTFOLIO · MES RÉALISATIONS</p>
      <h1>Communication <span>&</span> Marketing.</h1>
      <p class="intro-description">
        Storytelling, stratégie de marque et création de contenus digitaux.
        Découvrez une sélection de mes projets.
      </p>
      <div class="project-count">02 <span>PROJETS</span></div>
    </header>

    <section class="communication-grid">
      <NuxtLink
        v-for="project in projects"
        :key="project.slug"
        :to="`/projects/communication/${project.slug}`"
        class="communication-card"
      >
        <div class="card-image">
          <img :src="project.image" :alt="`Visuel du projet ${project.title}`">
          <span class="card-number">{{ project.number }}</span>
          <span class="card-arrow">↗</span>
        </div>

        <div class="card-info">
          <div>
            <p class="card-category">{{ project.category }}</p>
            <h2>{{ project.title }}</h2>
          </div>
          <p class="card-description">{{ project.description }}</p>
        </div>
      </NuxtLink>
    </section>
  </main>
</template>

<style scoped>
.communication-page {
  min-height: 100vh;
  padding: 125px 9% 100px;
  max-width: 1700px;
  margin: 0 auto;
}

.communication-intro {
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

.communication-intro h1 {
  font-size: clamp(42px, 6vw, 76px);
  line-height: 1.05;
  margin: 0 0 22px;
}

.communication-intro h1 span {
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

.communication-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 48px 28px;
}

.communication-card {
  min-width: 0;
  color: var(--text);
  text-decoration: none;
}

.card-image {
  position: relative;
  height: 370px;
  overflow: hidden;
  border-radius: 14px;
  background: var(--surface);
  border: 1px solid var(--border);
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 15px;
  transition: transform .5s ease;
}

.communication-card:hover .card-image img {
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

@media (max-width: 750px) {
  .communication-page {
    padding: 105px 6% 70px;
  }

  .communication-intro {
    margin-bottom: 40px;
  }

  .project-count {
    position: static;
    margin-top: 25px;
  }

  .communication-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .card-image {
    height: 320px;
  }
}
</style>
