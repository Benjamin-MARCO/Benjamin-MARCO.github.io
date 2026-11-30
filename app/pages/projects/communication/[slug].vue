
<script setup lang="ts">
const route = useRoute()

const projects = [
  {
    slug: 'reboot',
    title: 'RE-BOOT',
    category: 'Storytelling & réseaux sociaux',
    subtitle: 'Faire de chaque pas un geste plus responsable.',
    description: 'RE-BOOT est un projet de communication autour d’une marque de chaussures qui met en avant une approche plus responsable de la mode.',
    objective: 'Présenter l’univers de RE-BOOT à travers un contenu Instagram attractif, capable de mettre en valeur les engagements et les caractéristiques de la marque.',
    universe: 'RE-BOOT développe un univers autour de chaussures pensées pour associer style, confort et engagement écologique. La communication s’appuie sur la durabilité, les matériaux recyclables et biodégradables ainsi que sur une consommation plus responsable.',
    positioning: 'Une marque de chaussures qui souhaite associer style et responsabilité environnementale.',
    process: [
      'Définition du message et de l’univers de communication.',
      'Construction d’un storytelling autour de la consommation responsable.',
      'Rédaction du texte de présentation et des arguments de marque.',
      'Création d’un post Instagram avec visuel, description et hashtags.'
    ],
    conclusion: 'Le post Instagram met en scène une chaussure dans un environnement naturel. Le texte accompagne le visuel en présentant les engagements de RE-BOOT et en expliquant les raisons de choisir une consommation plus responsable.',
    skills: 'Storytelling · Copywriting · Communication digitale · Réseaux sociaux',
    software: 'Création graphique · Rédaction de contenu',
    images: [
      {
        src: '/images/projects/communication/reboot-instagram.png',
        label: 'Post Instagram RE-BOOT'
      }
    ]
  },
  {
    slug: 'nomad',
    title: 'NOMAD',
    category: 'Marketing & communication digitale',
    subtitle: 'Imaginer une expérience de vente pour les aventuriers.',
    description: 'NOMAD est un projet de création autour du Stratos 20, un sac de randonnée imaginé pour associer praticité, confort et technologie.',
    objective: 'Créer une représentation de site e-commerce pour présenter le produit et donner envie de l’acheter, puis concevoir un post Instagram pour promouvoir le sac sur les réseaux sociaux.',
    universe: 'Le Stratos 20 est présenté comme un sac de randonnée économique, design et ingénieux. Le projet met en avant sa pochette secrète pour ordinateur, son confort ergonomique, ses matériaux en plastique dégradable, sa résistance aux intempéries, son port USB et ses panneaux solaires.',
    positioning: 'Un sac de randonnée qui associe équipement pratique et fonctionnalités technologiques.',
    process: [
      'Définition de l’univers de la marque NOMAD et du produit Stratos 20.',
      'Organisation des informations et des caractéristiques du sac.',
      'Conception d’une maquette de site e-commerce avec présentation du produit, description, visuels et prix.',
      'Création d’un post Instagram pour présenter le sac dans son environnement de randonnée.'
    ],
    conclusion: 'Le projet se compose de deux supports complémentaires : une maquette de site e-commerce pour présenter le Stratos 20 et une publication Instagram pour le mettre en avant. L’ensemble vise à construire une présentation cohérente du produit et à valoriser ses fonctionnalités.',
    skills: 'Marketing produit · Communication digitale · Présentation commerciale · Réseaux sociaux',
    software: 'Maquette web · Création graphique · Rédaction de contenu',
    images: [
      {
        src: '/images/projects/communication/nomad-site.png',
        label: 'Maquette du site e-commerce NOMAD'
      },
      {
        src: '/images/projects/communication/nomad-instagram.png',
        label: 'Post Instagram NOMAD'
      }
    ]
  }
]

const project = computed(() =>
  projects.find(item => item.slug === route.params.slug)
)

if (!project.value) {
  throw createError({ statusCode: 404, statusMessage: 'Projet introuvable' })
}

useSeoMeta({
  title: () => `${project.value?.title} | Benjamin MARCO`,
  description: () => project.value?.description
})
</script>

<template>
  <main v-if="project" class="project-detail">
    <NuxtLink to="/projects/communication" class="back-link">
      ← Retour aux projets
    </NuxtLink>

    <header class="detail-header">
      <p class="eyebrow">{{ project.category }}</p>
      <h1>{{ project.title }}<span>.</span></h1>
      <p class="subtitle">{{ project.subtitle }}</p>
    </header>

    <section class="detail-section">
      <p class="section-label">01 / PRÉSENTATION</p>
      <h2>À propos du projet</h2>
      <p>{{ project.description }}</p>

      <div class="brand-intro">
        <div>
          <p class="section-label">LE CONCEPT</p>
          <p>{{ project.universe }}</p>
        </div>

        <div>
          <p class="section-label">POSITIONNEMENT</p>
          <p>{{ project.positioning }}</p>
        </div>
      </div>
    </section>

    <section class="detail-section visual-section">
      <p class="section-label">02 / RÉALISATIONS</p>
      <h2>Les supports de communication</h2>

      <div class="project-visuals">
        <div
          v-for="(image, index) in project.images"
          :key="image.src"
          class="visual-item"
        >
          <p class="section-label">
            {{ String(index + 1).padStart(2, '0') }} / {{ image.label }}
          </p>
          <div class="visual-image">
            <img :src="image.src" :alt="image.label">
          </div>
        </div>
      </div>
    </section>

    <section class="detail-section">
      <p class="section-label">03 / OBJECTIF</p>
      <h2>L'intention créative</h2>
      <p>{{ project.objective }}</p>
    </section>

    <section class="detail-section">
      <p class="section-label">04 / PROCESSUS</p>
      <h2>Les étapes de création</h2>
      <ol>
        <li v-for="(step, index) in project.process" :key="index">
          {{ step }}
        </li>
      </ol>
    </section>

    <section class="detail-section">
      <p class="section-label">05 / RÉSULTAT</p>
      <h2>Une communication cohérente.</h2>
      <div class="project-conclusion">
        <p>{{ project.conclusion }}</p>
      </div>
    </section>

    <section class="detail-section information">
      <div>
        <p class="section-label">COMPÉTENCES</p>
        <p>{{ project.skills }}</p>
      </div>

      <div>
        <p class="section-label">OUTILS & SUPPORTS</p>
        <p>{{ project.software }}</p>
      </div>
    </section>

    <NuxtLink to="/projects/communication" class="back-bottom">
      Découvrir les autres projets <span>↗</span>
    </NuxtLink>
  </main>
</template>

<style scoped>
.project-detail {
  min-height: 100vh;
  max-width: 1100px;
  margin: 0 auto;
  padding: 125px 8% 100px;
}

.back-link {
  display: inline-block;
  margin-bottom: 65px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
}

.detail-header {
  margin-bottom: 100px;
}

.eyebrow,
.section-label {
  color: var(--accent);
  font-size: 11px;
  letter-spacing: 3px;
  font-weight: 700;
}

.detail-header h1 {
  font-size: clamp(48px, 8vw, 90px);
  line-height: 1;
  margin: 20px 0;
}

.detail-header h1 span {
  color: var(--accent);
}

.subtitle {
  color: var(--text-secondary);
  font-size: 20px;
  line-height: 1.6;
  max-width: 650px;
}

.detail-section {
  padding: 35px 0;
  border-top: 1px solid var(--border);
}

.detail-section h2 {
  font-size: 28px;
  margin: 15px 0;
}

.detail-section > p:last-child,
.detail-section li,
.information p:last-child {
  color: var(--text-secondary);
  line-height: 1.9;
  font-size: 15px;
}

.detail-section ol {
  padding-left: 22px;
}

.detail-section li {
  padding: 7px 0;
}

.brand-intro {
  display: grid;
  gap: 24px;
  margin-top: 35px;
}

.brand-intro > div {
  padding: 24px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--surface);
}

.brand-intro .section-label {
  margin-bottom: 12px;
}

.project-visuals {
  display: grid;
  grid-template-columns: 1fr;
  gap: 35px;
  margin-top: 35px;
}

.visual-item {
  min-width: 0;
}

.visual-image {
  width: 100%;
  height: 480px;
  margin-top: 18px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
}

.visual-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform .4s ease;
}

.visual-image:hover img {
  transform: scale(1.025);
}

.project-conclusion {
  margin-top: 25px;
  padding: 30px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
}

.project-conclusion p {
  color: var(--text-secondary);
  font-size: 16px;
  line-height: 1.9;
}

.information {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 35px;
}

.back-bottom {
  display: inline-block;
  margin-top: 55px;
  color: var(--text);
  text-decoration: none;
  font-weight: 700;
}

.back-bottom span {
  color: var(--accent);
}

@media (max-width: 700px) {
  .project-detail {
    padding: 105px 6% 70px;
  }

  .back-link {
    margin-bottom: 45px;
  }

  .detail-header {
    margin-bottom: 65px;
  }

  .information {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .visual-image {
    height: 350px;
  }
}
</style>
