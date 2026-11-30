
<script setup lang="ts">

const showAllExperiences = ref(false)

const visibleExperiences = computed(() => {
  return showAllExperiences.value
    ? experiences
    : experiences.slice(0, 3)
})





const experiences = [
  {
    period: '2025 – Aujourd’hui',
    title: 'Serveur polyvalent · CDI',
    company: "L'Entre Nous",
    type: 'CDI',
    description:
      "Une première année à temps plein, puis la poursuite de mon activité les week-ends en parallèle de mes études. Accueil, conseil, service, préparation des boissons, encaissement et organisation du service."
  },
  {
    period: '2024 · 4 mois',
    title: 'Employé commercial polyvalent',
    company: 'E.Leclerc · Boulangerie',
    type: 'CDD',
    description:
      "Mise en rayon, vente, conseil auprès des clients et participation à la bonne tenue de l'espace boulangerie."
  },
  {
    period: '2022 · 2 mois',
    title: 'Dessinateur-projeteur',
    company: 'Rosler France',
    type: 'Intérim',
    description:
      "Expérience dans le domaine du dessin industriel et de la conception technique."
  },
  {
    period: '2021 · 1 mois',
    title: 'Dessinateur-projeteur',
    company: 'Soletanche-Bachy',
    type: 'Stage',
    description:
      "Participation à des projets techniques : prises de mesures, modélisation, réalisation de plans et dessins mécaniques."
  },
  {
    period: '2019 · 1 mois',
    title: 'Dessinateur industriel',
    company: 'FL Environnement',
    type: 'Stage',
    description:
      "Découverte du dessin industriel, prises de mesures, réalisation de plans techniques et découverte de l'impression 3D."  },
  {
    period: '2019 · 3 semaines',
    title: 'Dessinateur industriel',
    company: 'Service des essences des armées',
    type: 'Stage',
    description:
      "Travaux de mesures, modélisation et réalisation de dessins de pièces techniques."
  },
  {
    period: '2018 · 2 mois',
    title: 'Dessinateur industriel',
    company: 'BFI',
    type: 'Stage',
    description:
      "Participation à des projets techniques, prises de mesures, réalisation de plans et découverte de la conception mécanique."
  },
  {
    period: '2017 · 1 semaine',
    title: 'Service du personnel et informatique',
    company: 'Inspection Académique',
    type: 'Stage',
    description:
      "Découverte du fonctionnement des services administratifs, gestion de documents et recherches informatiques."
  }
]

const education = [
  {
    period: '2026 – Aujourd’hui',
    title: 'Bachelor Communication et Marketing',
    school: 'MyDigitalSchool',
    description:
      "Formation orientée vers la communication, le marketing, la stratégie de marque et les outils digitaux."
  },
  {
    period: '2020 – 2022',
    title: 'BTS Conception de Produits Industriels (CPI)',
    school: 'Formation technique',
    description:
      "Formation en conception industrielle, dessin technique et développement de produits."
  },
  {
    period: '2017 – 2020',
    title: 'Bac professionnel EDPI',
    school: 'Étude et Définition de Produits Industriels',
    description:
      "Apprentissage du dessin industriel, de la conception technique et de la représentation de produits."
  }
]

const complementaryTraining = [
  {
    title: 'BEP',
    period: '2019',
    description: 'Diplôme obtenu au cours de mon parcours en filière EDPI.'
  },
  {
    title: 'Formation SolidWorks',
    period: '2019',
    description: 'Mécano-soudé, assemblages complexes et tôlerie.'
  }
]

const skillGroups = [
  {
    title: 'Communication & relation client',
    description: 'Des compétences développées pendant mes expériences professionnelles et mes projets.',
    skills: [
      'Accueil et conseil',
      'Relation client',
      'Communication',
      'Travail en équipe',
      'Organisation',
      'Polyvalence',
      'Autonomie'
    ]
  },
  {
    title: 'Graphisme & création',
    description: 'Des outils utilisés pour réaliser et travailler des créations visuelles.',
    skills: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Krita',
      'Paint Tool SAI',
      'Dessin numérique',
      'Dessin technique'
    ]
  },
{
  title: 'Web & développement',
  description: "Des connaissances acquises notamment par l'apprentissage personnel.",
  skills: [
    'HTML',
    'CSS',
    'JavaScript',
    'PHP',
    'Webdesign'
  ]
},
  {
    title: 'Vidéo & contenu',
    description: 'Des outils utilisés pour la création et le montage de contenus.',
    skills: [
      'Adobe Premiere Pro',
      'DaVinci Resolve',
      'CapCut',
      'OBS Studio',
      'Création vidéo'
    ]
  },
  {
    title: 'Conception technique',
    description: 'Des connaissances issues de mon ancien parcours en conception industrielle.',
    skills: [
      'SolidWorks',
      'CATIA V5',
      'Autodesk Inventor',
      'Lecture de plans',
      'Prise de mesures',
      'Conception industrielle'
    ]
  },
  {
    title: 'Informatique & bureautique',
    description: 'Des connaissances développées pendant mes formations et expériences.',
    skills: [
      'Montage PC',
      'Configuration informatique',
      'Microsoft Word',
      'Microsoft Excel',
      'Microsoft PowerPoint'
    ]
  }
]

const interests = [
  {
    number: '01',
    title: 'Graphisme & Design',
    description: 'Identités visuelles, compositions graphiques et recherche de directions artistiques.'
  },
  {
    number: '02',
    title: 'Communication & Marketing',
    description: 'Stratégie de communication, storytelling, réseaux sociaux et création de contenu.'
  },
  {
    number: '03',
    title: 'Photographie',
    description: 'Prise de vue, recherche visuelle, retouche et mise en valeur des images.'
  },
  {
    number: '04',
    title: 'Digital & Webdesign',
    description: 'Création de sites, interfaces numériques et expériences utilisateur.'
  }
]
</script>

<template>
  <div class="about-page">

    <!-- INTRODUCTION -->
    <section class="about-hero">
      <div class="hero-content">
        <p class="section-label">QUI SUIS-JE ? · À PROPOS</p>

        <h1>
          Derrière les idées,<br />
          <span class="gradient-text">il y a une personne.</span>
        </h1>

        <p class="hero-description">
          Je m'appelle Benjamin MARCO, étudiant en Bachelor Communication
          et Marketing à MyDigitalSchool.
        </p>

        <p class="hero-description">
          Mon parcours m'a amené à explorer différents univers :
          la conception technique, le graphisme, la communication
          et la création digitale. Aujourd'hui, je souhaite réunir
          ces expériences autour de projets créatifs et concrets.
        </p>

        <NuxtLink to="/projects" class="about-button">
          Découvrir mes projets <span>↗</span>
        </NuxtLink>
      </div>

      <div class="hero-visual">
        <div class="visual-glow"></div>
        <div class="visual-ring ring-one"></div>
        <div class="visual-ring ring-two"></div>
        <div class="visual-orb">
          <span>BM</span>
        </div>
        <div class="visual-caption">
          <span class="caption-dot"></span>
          CRÉATIVITÉ · COMMUNICATION · DIGITAL
        </div>
      </div>
    </section>

    <!-- EXPÉRIENCES PROFESSIONNELLES -->
    <section class="journey-section">
      <div class="section-heading reveal">
        <div>
          <p class="section-label">MON PARCOURS</p>
          <h2>
            Mes expériences <span class="gradient-text">professionnelles.</span>
          </h2>
        </div>
        <p class="heading-description">
          De mes premières expériences en dessin industriel
          à la restauration, chaque étape m'a apporté
          de nouvelles connaissances.
        </p>
      </div>

      <div class="journey-card">
        <div class="journey-line"></div>

        <article
          v-for="(experience, index) in visibleExperiences"
          :key="experience.company + experience.period"
          class="experience reveal"
        >
          <div class="experience-marker">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
          </div>

          <div class="experience-content">
            <span class="experience-period">{{ experience.period }}</span>
            <h3>{{ experience.title }}</h3>
            <p class="experience-company">{{ experience.company }}</p>
            <span class="experience-type">{{ experience.type }}</span>
            <p class="experience-description">
              {{ experience.description }}
            </p>
          </div>
        </article>
      </div>
      <div class="experiences-toggle">
        <button
          class="about-button"
          @click="showAllExperiences = !showAllExperiences"
        >
          {{ showAllExperiences ? 'Voir moins' : 'Voir les autres expériences' }}
          <span>{{ showAllExperiences ? '↑' : '↓' }}</span>
        </button>
      </div>
    </section>

    <!-- FORMATIONS -->
    <section class="education-section">
      <div class="section-heading reveal">
        <div>
          <p class="section-label">MON PARCOURS SCOLAIRE</p>
          <h2>
            Mes <span class="gradient-text">formations.</span>
          </h2>
        </div>
        <p class="heading-description">
          Un parcours qui m'a permis de découvrir plusieurs domaines
          et de faire évoluer mon orientation.
        </p>
      </div>

      <div class="education-grid">
        <article
          v-for="(item, index) in education"
          :key="item.title"
          class="education-card reveal"
        >
          <span class="education-number">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <span class="education-period">{{ item.period }}</span>
          <h3>{{ item.title }}</h3>
          <p class="education-school">{{ item.school }}</p>
          <p class="education-description">{{ item.description }}</p>
        </article>
      </div>

      <div class="complementary-section">
        <p class="section-label">FORMATIONS COMPLÉMENTAIRES</p>

        <div class="complementary-grid">
          <article
            v-for="item in complementaryTraining"
            :key="item.title"
            class="complementary-card reveal"
          >
            <div>
              <h3>{{ item.title }}</h3>
              <span>{{ item.period }}</span>
            </div>
            <p>{{ item.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- COMPÉTENCES -->
    <section class="skills-section">
      <div class="section-heading reveal">
        <div>
          <p class="section-label">MES CONNAISSANCES</p>
          <h2>
            Des compétences <span class="gradient-text">complémentaires.</span>
          </h2>
        </div>
        <p class="heading-description">
          Des compétences issues de mes formations, de mes expériences
          et de mes projets personnels.
        </p>
      </div>

      <div class="skills-grid">
        <article
          v-for="(group, index) in skillGroups"
          :key="group.title"
          class="skill-card reveal"
        >
          <span class="skill-number">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <h3>{{ group.title }}</h3>
          <p class="skill-description">{{ group.description }}</p>

          <div class="skills-list">
            <span
              v-for="skill in group.skills"
              :key="skill"
              class="skill-item"
            >
              {{ skill }}
            </span>
          </div>
        </article>
      </div>
    </section>

    <!-- UNIVERS -->
    <section class="interests-section">
      <div class="section-heading reveal">
        <div>
          <p class="section-label">MES UNIVERS</p>
          <h2>
            Ce qui m'<span class="gradient-text">anime.</span>
          </h2>
        </div>
        <p class="heading-description">
          Des domaines qui nourrissent ma curiosité et ma créativité.
        </p>
      </div>

      <div class="interests-grid">
        <article
          v-for="interest in interests"
          :key="interest.number"
          class="interest-card reveal"
        >
          <span class="interest-number">{{ interest.number }}</span>
          <h3>{{ interest.title }}</h3>
          <p>{{ interest.description }}</p>
        </article>
      </div>
    </section>

    <!-- PROJET PERSONNEL -->
    <section class="personal-project">
      <div class="personal-project-content reveal">
        <p class="section-label">PROJET PERSONNEL</p>
        <h2>
          Un univers qui me ressemble :
          <span class="gradient-text">Tatsu_rid3r.</span>
        </h2>
        <p>
          En parallèle de mes études, je développe un projet personnel
          autour de l'univers de la moto. À travers TikTok, Instagram
          et YouTube, je réalise mes propres vidéos et participe
          à la création de contenus visuels et photographiques.
        </p>
        <p>
          Ce projet me permet de pratiquer la création de contenu,
          la communication sur les réseaux sociaux et la retouche photo,
          notamment avec Adobe Lightroom.
        </p>
        <NuxtLink to="/projects/communication" class="about-button">
          Découvrir le projet <span>↗</span>
        </NuxtLink>
      </div>

      <div class="personal-project-visual">
        <div class="project-orbit orbit-one"></div>
        <div class="project-orbit orbit-two"></div>
        <div class="project-initials">TR</div>
        <span class="project-caption">TATSU_RID3R</span>
      </div>
    </section>

    <!-- CONTACT -->
    <section class="about-contact">
      <p class="section-label">ET MAINTENANT ?</p>
      <h2>
        Faisons quelque chose
        <span class="gradient-text">ensemble.</span>
      </h2>
      <p>
        Un projet, une idée ou simplement envie d'échanger ?
        Je serai ravi d'en discuter.
      </p>
      <NuxtLink to="/contact" class="about-button">
        Me contacter <span>↗</span>
      </NuxtLink>
    </section>

  </div>
</template>

<style scoped>
.about-page {
  max-width: 1600px;
  margin: auto;
  padding: 0 9% 100px;
}

.section-label {
  color: var(--color-purple-light);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 4px;
  margin-bottom: 22px;
}

.gradient-text {
  background: var(--gradient-light);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.about-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 15px 22px;
  margin-top: 22px;
  border-radius: 7px;
  background: var(--gradient-main);
  color: white;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  transition: .3s ease;
}

.about-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(120,43,255,.25);
}

.about-button span {
  font-size: 17px;
}

/* INTRODUCTION */

.about-hero {
  min-height: 100vh;
  min-height: 100svh;
  box-sizing: border-box;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 55px;
  padding-top: 110px;
}

.hero-content h1 {
  font-size: clamp(42px, 5vw, 68px);
  line-height: 1.12;
  letter-spacing: -2.5px;
  margin-bottom: 30px;
}

.hero-description {
  color: var(--muted);
  font-size: 15px;
  line-height: 1.9;
  max-width: 610px;
  margin-bottom: 15px;
}

/* SPHÈRE BM */

.hero-visual {
  min-height: 390px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.visual-glow {
  position: absolute;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: var(--gradient);
  filter: blur(90px);
  opacity: .35;
}

.visual-orb {
  width: 205px;
  height: 205px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, #782BFF, #176BFF 70%, #11111B);
  box-shadow: inset -15px -15px 40px rgba(0,0,0,.3),
              0 0 70px rgba(120,43,255,.3);
  position: relative;
  z-index: 2;
  animation: orb-float 5s ease-in-out infinite;
}

.visual-orb span {
  color: white;
  font-size: 52px;
  font-weight: 800;
  letter-spacing: -4px;
}

.visual-ring {
  position: absolute;
  border: 1px solid rgba(166,130,255,.35);
  border-radius: 50%;
  transform: rotate(-25deg);
}

.ring-one {
  width: 320px;
  height: 125px;
}

.ring-two {
  width: 370px;
  height: 170px;
  transform: rotate(55deg);
  border-color: rgba(23,107,255,.3);
}

.visual-caption {
  position: absolute;
  bottom: 15px;
  color: var(--muted);
  font-size: 9px;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.caption-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--color-purple-light);
  box-shadow: 0 0 10px var(--color-purple);
}

/* TITRES DE SECTION */

.journey-section,
.education-section,
.skills-section,
.interests-section {
  padding: 85px 0;
  border-top: 1px solid var(--border);
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 30px;
  margin-bottom: 45px;
}

.section-heading h2 {
  font-size: clamp(30px, 4vw, 43px);
  letter-spacing: -1.5px;
  line-height: 1.2;
}

.heading-description {
  color: var(--muted);
  max-width: 340px;
  font-size: 13px;
  line-height: 1.8;
}

/* EXPÉRIENCES */

.journey-card {
  position: relative;
  padding: 35px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.journey-line {
  position: absolute;
  left: 55px;
  top: 65px;
  bottom: 65px;
  width: 1px;
  background: linear-gradient(var(--color-purple), var(--color-blue));
  opacity: .5;
}

.experience {
  position: relative;
  display: flex;
  gap: 30px;
  padding: 20px 0 35px;
}

.experience:last-child {
  padding-bottom: 10px;
}

.experience-marker {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--surface-hover);
  border: 1px solid var(--color-purple);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-purple-light);
  font-size: 10px;
  font-weight: 700;
  z-index: 1;
}

.experience-content {
  min-width: 0;
}

.experience-period {
  color: var(--color-purple-light);
  font-size: 10px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.experience-content h3 {
  font-size: 19px;
  margin: 9px 0 5px;
}

.experience-company {
  color: var(--color-blue-light);
  font-size: 13px;
  margin-bottom: 10px;
}

.experience-type {
  display: inline-block;
  color: var(--muted);
  font-size: 10px;
  padding: 5px 9px;
  border: 1px solid var(--border);
  border-radius: 4px;
  margin-bottom: 12px;
}

.experience-description {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
  max-width: 700px;
}

/* FORMATIONS */

.education-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 15px;
}

.education-card,
.complementary-card {
  padding: 25px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  transition: .3s ease;
}

.education-card:hover,
.complementary-card:hover {
  border-color: var(--color-purple);
  transform: translateY(-3px);
}

.education-number {
  display: block;
  color: var(--color-purple-light);
  font-size: 11px;
  letter-spacing: 2px;
  margin-bottom: 20px;
}

.education-period {
  color: var(--color-blue-light);
  font-size: 10px;
  letter-spacing: 1px;
}

.education-card h3 {
  font-size: 17px;
  line-height: 1.5;
  margin: 12px 0 8px;
}

.education-school {
  color: var(--color-purple-light);
  font-size: 12px;
  margin-bottom: 14px;
}

.education-description,
.complementary-card p {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.8;
}

.complementary-section {
  margin-top: 45px;
}

.complementary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.complementary-card > div {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.complementary-card h3 {
  font-size: 16px;
}

.complementary-card span {
  color: var(--color-purple-light);
  font-size: 11px;
}

/* COMPÉTENCES */

.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.skill-card {
  padding: 27px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  transition: .3s ease;
}

.skill-card:hover {
  border-color: var(--color-purple);
}

.skill-number {
  color: var(--color-purple-light);
  font-size: 11px;
  letter-spacing: 2px;
}

.skill-card h3 {
  font-size: 17px;
  margin: 15px 0 10px;
}

.skill-description {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
  margin-bottom: 20px;
}

.skills-list {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.skill-item {
  padding: 9px 12px;
  background: var(--surface-hover);
  border: 1px solid var(--border);
  border-radius: 5px;
  color: var(--text);
  font-size: 11px;
  transition: .3s ease;
}

.skill-item:hover {
  border-color: var(--color-purple);
  color: var(--color-purple-light);
}

/* UNIVERS */

.interests-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.interest-card {
  min-height: 180px;
  padding: 25px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface);
  transition: .3s ease;
}

.interest-card:hover {
  transform: translateY(-4px);
  border-color: var(--color-purple);
}

.interest-number {
  color: var(--color-purple-light);
  font-size: 10px;
  letter-spacing: 2px;
}

.interest-card h3 {
  font-size: 19px;
  margin: 22px 0 10px;
}

.interest-card p {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

/* TATSU_RID3R */

.personal-project {
  display: grid;
  grid-template-columns: 1.2fr .8fr;
  align-items: center;
  gap: 35px;
  padding: 55px;
  margin: 30px 0 85px;
  border: 1px solid var(--border);
  border-radius: 14px;
  background:
    radial-gradient(ellipse at 100% 50%, rgba(23,107,255,.13), transparent 55%),
    radial-gradient(ellipse at 0% 100%, rgba(120,43,255,.13), transparent 60%),
    var(--surface);
}

.personal-project-content h2 {
  font-size: clamp(27px, 3vw, 38px);
  line-height: 1.2;
  letter-spacing: -1px;
  margin-bottom: 20px;
}

.personal-project-content > p:not(.section-label) {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.9;
  margin-bottom: 12px;
}

.personal-project-visual {
  min-height: 260px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-initials {
  width: 145px;
  height: 145px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, #782BFF, #176BFF);
  color: white;
  font-size: 47px;
  font-weight: 800;
  letter-spacing: -3px;
  box-shadow: 0 0 65px rgba(120,43,255,.3);
  z-index: 2;
}

.project-orbit {
  position: absolute;
  border: 1px solid rgba(166,130,255,.35);
  border-radius: 50%;
}

.orbit-one {
  width: 260px;
  height: 100px;
  transform: rotate(-25deg);
}

.orbit-two {
  width: 290px;
  height: 135px;
  transform: rotate(50deg);
  border-color: rgba(23,107,255,.4);
}

.project-caption {
  position: absolute;
  bottom: 0;
  color: var(--muted);
  font-size: 10px;
  letter-spacing: 4px;
}

/* CONTACT */

.about-contact {
  padding: 75px 30px;
  text-align: center;
  border: 1px solid var(--border);
  border-radius: 14px;
  background:
    radial-gradient(ellipse at 50% 100%, rgba(120,43,255,.15), transparent 65%),
    var(--surface);
}

.about-contact h2 {
  font-size: clamp(28px, 4vw, 42px);
  letter-spacing: -1px;
  margin-bottom: 17px;
}

.about-contact > p:not(.section-label) {
  color: var(--muted);
  font-size: 13px;
  line-height: 1.8;
}

/* ANIMATION */

@keyframes orb-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-13px); }
}

/* TABLETTE */

@media (max-width: 950px) {
  .about-page {
    padding-left: 6%;
    padding-right: 6%;
  }

  .about-hero {
    gap: 20px;
    min-height: 540px;
  }

  .visual-orb {
    width: 165px;
    height: 165px;
  }

  .visual-orb span {
    font-size: 43px;
  }

  .ring-one {
    width: 270px;
  }

  .ring-two {
    width: 290px;
  }

  .education-grid {
    grid-template-columns: 1fr;
  }

  .personal-project {
    padding: 35px;
  }
}

/* MOBILE */

@media (max-width: 650px) {
  .about-page {
    padding: 0 6% 65px;
  }

  .about-hero {
    grid-template-columns: 1fr;
  }

  .hero-content h1 {
    font-size: clamp(39px, 10vw, 54px);
    letter-spacing: -2px;
  }

  .hero-description {
    font-size: 13px;
  }

  .hero-visual {
    min-height: 310px;
  }

  .visual-orb {
    width: 145px;
    height: 145px;
  }

  .visual-orb span {
    font-size: 38px;
  }

  .ring-one {
    width: 245px;
    height: 100px;
  }

  .ring-two {
    width: 260px;
    height: 130px;
  }

  .journey-section,
  .education-section,
  .skills-section,
  .interests-section {
    padding: 60px 0;
  }

  .section-heading {
    align-items: flex-start;
    flex-direction: column;
    gap: 15px;
    margin-bottom: 30px;
  }

  .journey-card {
    padding: 22px 15px;
  }

  .journey-line {
    left: 35px;
  }

  .experience {
    gap: 17px;
  }

  .experience-marker {
    width: 38px;
    height: 38px;
  }

  .experience-content h3 {
    font-size: 16px;
  }

  .experience-description {
    font-size: 12px;
  }

  .complementary-grid,
  .skills-grid,
  .interests-grid {
    grid-template-columns: 1fr;
  }

  .work-grid {
    grid-template-columns: 1fr;
  }

  .personal-project {
    grid-template-columns: 1fr;
    padding: 30px 20px;
    margin-bottom: 60px;
  }

  .personal-project-visual {
    min-height: 240px;
  }

  .about-contact {
    padding: 55px 20px;
  }
}

/* PETITS ÉCRANS */

@media (max-width: 380px) {
  .hero-content h1 {
    font-size: 36px;
  }

  .section-heading h2 {
    font-size: 29px;
  }

  .experience {
    gap: 12px;
  }

  .skill-item {
    padding: 8px 10px;
    font-size: 10px;
  }

  .complementary-card {
    padding: 20px;
  }
  
}

/* ACCESSIBILITÉ : ANIMATIONS RÉDUITES */

@media (prefers-reduced-motion: reduce) {
  .visual-orb {
    animation: none;
  }

  .about-button,
  .education-card,
  .complementary-card,
  .skill-card,
  .interest-card {
    transition: none;
  }
}



/* SECTIONS PLEIN ÉCRAN */


.journey-section,
.education-section,
.skills-section,
.interests-section,
.about-contact {
  min-height: 100vh;
  min-height: 100svh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.about-hero {
  min-height: 100vh;
  min-height: 100svh;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
}


/* BOUTON VOIR PLUS */

.experiences-toggle {
  display: flex;
  justify-content: center;
  margin-top: 25px;
}

/* ADAPTATION MOBILE */

@media (max-width: 650px) {
  .about-hero,
  .journey-section,
  .education-section,
  .skills-section,
  .interests-section,
  .personal-project,
  .about-contact {
    min-height: 100svh;
    padding-top: 55px;
    padding-bottom: 55px;
  }



}

</style>
