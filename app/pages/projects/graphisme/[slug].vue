
<script setup lang="ts">
const route = useRoute()
const theme = useState<'dark' | 'light'>('theme', () => 'dark')

const projects = [
  {
    slug: 'stilart',
    title: 'STILART',
    category: 'Identité visuelle',
    subtitle: 'Donner une identité à une nouvelle vision du confort moto.',
    description: 'STILART est une marque fictive spécialisée dans les équipements et accessoires moto, avec une attention particulière portée aux sièges ergonomiques et innovants.',
    objective: 'Créer un univers de marque reconnaissable, moderne et associé à l’univers de la moto.',
    process: [
      'Définition de l’univers et du positionnement de la marque.',
      'Recherche de couleurs et de typographies.',
      'Création des éléments de l’identité visuelle.',
      'Réalisation du logo, du brandboard et du moodboard.'
    ],
    skills: 'Branding · Direction artistique · Design graphique',
    software: 'Canva · Outils de création graphique',
    cover: '/images/projects/graphisme/stilart/logo.png',
    context: 'Projet pédagogique',
    school: 'MyDigitalSchool',
    universe: 'STILART est une marque fictive d’équipements et accessoires moto qui imagine une nouvelle approche du confort. Son objectif est de proposer des sièges ergonomiques et innovants, pensés pour améliorer l’expérience des motards.',
    positioning: 'Une marque moderne qui associe confort, innovation et identité visuelle forte.',
    conclusion: 'À travers STILART, j’ai développé une identité visuelle cohérente autour du confort et de l’innovation dans l’univers moto. Ce projet m’a permis de travailler le branding, la direction artistique et la création d’un univers de marque complet.',
    images: [
      {
        src: '/images/projects/graphisme/stilart/logo.png',
        label: 'Logo STILART'
      },
      {
        src: '/images/projects/graphisme/stilart/brandboard.png',
        label: 'Brandboard'
      },
      {
        src: '/images/projects/graphisme/stilart/moodboard.png',
        label: 'Moodboard'
      }
    ]
  },
  {
    slug: 'archipel',
    title: 'L’ARCHIPEL',
    category: 'Refonte de logo',
    subtitle: 'Moderniser une identité visuelle existante.',
    description: 'Un travail de refonte graphique réalisé pour une chaîne YouTube.',
    objective: 'Moderniser le logo d’origine tout en préservant les éléments qui permettent de reconnaître l’identité de L’ARCHIPEL.',
    process: [
      'Analyse du logo d’origine et de ses éléments graphiques.',
      'Conservation des symboles emblématiques : l’île et le palmier.',
      'Retravail de la typographie circulaire et de la composition.',
      'Amélioration de la lisibilité et réalisation de la nouvelle proposition.'
    ],
    skills: 'Identité visuelle · Composition · Typographie',
    software: 'Adobe Photoshop',
    context: 'Projet personnel',
    universe: 'L’ARCHIPEL est une chaîne YouTube dont le logo s’appuie sur un univers insulaire, représenté notamment par une île et un palmier.',
    positioning: 'Une identité visuelle modernisée qui conserve les codes graphiques de la chaîne.',
    conclusion: 'Cette refonte m’a permis de retravailler une identité existante en conservant ses éléments reconnaissables, tout en améliorant sa composition et sa lisibilité.',
    images: [
      {
        src: '/images/projects/graphisme/archipel-original.png',
        label: 'Logo original'
      },
      {
        src: '/images/projects/graphisme/archipel-final.png',
        label: 'Nouvelle version'
      }
    ]
  },
  {
    slug: 'restaurant',
    title: 'VIET’ MIAM',
    category: 'Création de logo',
    subtitle: 'Donner une identité visuelle à un restaurant aux inspirations vietnamiennes.',
    description: 'Viet’ Miam est un projet client pour lequel j’ai été sollicité afin de créer une identité visuelle. L’objectif était de concevoir un logo qui reflète l’univers du restaurant et son inspiration vietnamienne.',
    objective: 'Créer un logo chaleureux, accueillant et facilement reconnaissable, en faisant ressortir l’univers culinaire vietnamien à travers une identité graphique accessible et conviviale.',
    process: [
      'Prise en compte de la demande et de l’univers du restaurant.',
      'Recherche d’une direction graphique autour de la culture et de la cuisine vietnamiennes.',
      'Création d’une première proposition avec un personnage et des éléments évoquant le Vietnam.',
      'Développement d’une seconde proposition avec des ajustements de couleurs et de composition.'
    ],
    skills: 'Création de logo · Identité visuelle · Design graphique',
    software: 'Adobe Photoshop',
    context: 'Projet client',
    universe: 'L’identité de Viet’ Miam s’inspire de la culture vietnamienne et de son univers culinaire. Le personnage, le chapeau conique et le bol permettent d’évoquer cette inspiration tout en donnant un visage sympathique à la marque.',
    positioning: 'Une identité chaleureuse et conviviale qui cherche à rendre l’univers du restaurant identifiable et accueillant.',
    conclusion: 'Deux propositions graphiques ont été réalisées et présentées au client. Ce projet m’a permis de travailler à partir d’une demande réelle, de traduire un univers dans une identité visuelle et d’explorer plusieurs pistes créatives. Le retour du client n’ayant pas encore été reçu, aucune des deux propositions n’est présentée comme une version définitive.',
    images: [
      {
        src: '/images/projects/graphisme/restaurant-1.png',
        label: 'Première proposition'
      },
      {
        src: '/images/projects/graphisme/restaurant-2.png',
        label: 'Seconde proposition'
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
    <NuxtLink to="/projects/graphisme" class="back-link">
      ← Retour aux projets
    </NuxtLink>

    <header class="detail-header">
      <p class="eyebrow">{{ project.category }}</p>
      <h1>{{ project.title }}<span>.</span></h1>
      <p class="subtitle">{{ project.subtitle }}</p>
    </header>

    <section
      v-if="project.slug === 'stilart' && project.cover"
      class="project-cover"
    >
      <img
        :src="project.slug === 'stilart' && theme === 'light'
          ? '/images/projects/graphisme/stilart/logo_blanc.png'
          : project.cover"
        :alt="`Identité visuelle ${project.title}`"
      />
    </section>

    <section class="detail-section">
      <p class="section-label">01 / PRÉSENTATION</p>
      <h2>À propos du projet</h2>
      <p>{{ project.description }}</p>

      <div
        v-if="project.slug === 'stilart' || project.slug === 'archipel' || project.slug === 'restaurant'"
        class="brand-intro"
      >
        <div>
          <p class="section-label">LE CONCEPT</p>
          <p>{{ project.universe }}</p>
        </div>

        <div>
          <p class="section-label">POSITIONNEMENT</p>
          <p>{{ project.positioning }}</p>
        </div>

        <div v-if="project.context" class="project-context">
          <span>{{ project.context }}</span>
          <span v-if="project.school">{{ project.school }}</span>
        </div>
      </div>
    </section>

    <section
      v-if="project.images?.length"
      class="detail-section visual-section"
    >
      <p class="section-label">02 / IDENTITÉ VISUELLE</p>
      <h2>Les éléments graphiques</h2>

      <template v-if="project.slug === 'stilart'">
        <div class="brand-visual">
          <div class="brand-item">
            <p class="section-label">01 / BRANDBOARD</p>
            <h3>Les fondations de l'identité</h3>
            <p>
              Les couleurs, les typographies et les éléments graphiques
              qui construisent l'identité visuelle de STILART.
            </p>
            <img
              src="/images/projects/graphisme/stilart/brandboard.png"
              alt="Brandboard STILART"
            >
          </div>

          <div class="brand-item">
            <p class="section-label">02 / MOODBOARD</p>
            <h3>L'univers de la marque</h3>
            <p>
              Les inspirations visuelles qui définissent l'ambiance
              et la direction artistique de STILART.
            </p>
            <img
              src="/images/projects/graphisme/stilart/moodboard.png"
              alt="Moodboard STILART"
            >
          </div>
        </div>
      </template>

      <template v-else-if="project.slug === 'archipel'">
        <div class="archipel-visual">
          <div
            v-for="image in project.images"
            :key="image.src"
            class="archipel-item"
          >
            <p class="section-label">{{ image.label }}</p>
            <div class="archipel-image">
              <img :src="image.src" :alt="image.label">
            </div>
          </div>
        </div>
      </template>

      <template v-else-if="project.slug === 'restaurant'">
        <div class="restaurant-visual">
          <div
            v-for="image in project.images"
            :key="image.src"
            class="restaurant-item"
          >
            <p class="section-label">{{ image.label }}</p>
            <div class="restaurant-image">
              <img :src="image.src" :alt="image.label">
            </div>
          </div>
        </div>
      </template>

      <div v-else class="detail-gallery">
        <figure v-for="image in project.images" :key="image.src">
          <div class="gallery-image">
            <img :src="image.src" :alt="image.label">
          </div>
          <figcaption>{{ image.label }}</figcaption>
        </figure>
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

    <section v-if="project.conclusion" class="detail-section">
      <p class="section-label">
        {{ project.slug === 'restaurant' ? '05 / PROPOSITIONS PRÉSENTÉES' : '05 / RÉSULTAT FINAL' }}
      </p>
      <h2>
        {{ project.slug === 'restaurant' ? 'Deux pistes créatives.' : 'Une identité, un univers.' }}
      </h2>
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
        <p class="section-label">OUTILS</p>
        <p>{{ project.software }}</p>
      </div>
    </section>

    <NuxtLink to="/projects/graphisme" class="back-bottom">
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

@media (max-width: 600px) {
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
}

.detail-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 30px;
}

.detail-gallery figure {
  margin: 0;
  min-width: 0;
}

.gallery-image {
  height: 320px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
}

.gallery-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform .4s ease;
}

.gallery-image:hover img {
  transform: scale(1.04);
}

.detail-gallery figcaption {
  margin-top: 12px;
  color: var(--text-secondary);
  font-size: 13px;
}

@media (max-width: 600px) {
  .detail-gallery {
    grid-template-columns: 1fr;
  }

  .gallery-image {
    height: 280px;
  }
}

.project-cover {
  width: 100%;
  height: 420px;
  margin: 40px 0 60px;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 18px;
  background: var(--surface);
}

.project-cover img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

@media (max-width: 600px) {
  .project-cover {
    height: 260px;
    margin: 30px 0 40px;
  }
}

.brand-intro {
  display: grid;
  gap: 28px;
  margin-top: 40px;
}

.brand-intro > div:not(.project-context) {
  padding: 24px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background: var(--surface);
}

.brand-intro .section-label {
  margin-bottom: 12px;
}

.project-context {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: var(--text-secondary);
  font-size: 13px;
}

.brand-visual {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 35px;
}

.brand-item {
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.brand-item img {
  width: 100%;
  height: 400px;
  margin-top: auto;
  padding: 15px;
  object-fit: contain;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
}

@media (max-width: 600px) {
  .brand-item img {
    height: 320px;
    margin-top: 20px;
  }
}

@media (max-width: 700px) {
  .brand-visual {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 35px;
  }

  .brand-item {
    width: 100%;
  }

  .brand-item img {
    width: 100%;
    height: 320px;
    margin-top: 20px;
  }
}

.archipel-visual {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 35px;
}

.archipel-item {
  min-width: 0;
}

.archipel-image {
  height: 400px;
  margin-top: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
}

.archipel-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

@media (max-width: 700px) {
  .archipel-visual {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .archipel-image {
    height: 320px;
  }
}

/* Viet' Miam */
.restaurant-visual {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
  margin-top: 35px;
}

.restaurant-item {
  min-width: 0;
}

.restaurant-image {
  height: 400px;
  margin-top: 20px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
}

.restaurant-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform .4s ease;
}

.restaurant-image:hover img {
  transform: scale(1.04);
}

@media (max-width: 700px) {
  .restaurant-visual {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .restaurant-image {
    height: 320px;
  }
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
</style>
