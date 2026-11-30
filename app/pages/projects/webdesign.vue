
<template>
  <main class="webdesign-page">
    <section class="hero">
      <span class="eyebrow">MES RÉALISATIONS DIGITALES</span>
      <h1>Webdesign <span>& Digital.</span></h1>
      <p>
        Imaginer, concevoir et donner vie à des expériences digitales.
        Découvrez mes projets autour du webdesign, de l'UI/UX et du développement web.
      </p>
    </section>

    <section class="projects-section">
      <div class="section-heading">
        <div>
          <span class="eyebrow">MON UNIVERS DIGITAL</span>
          <h2>Projets sélectionnés</h2>
        </div>
        <span class="project-count">04 PROJETS</span>
      </div>

      <div class="projects-grid">
        <!-- Ancien portfolio -->
        <article class="project-card">
          <div class="project-visual old-portfolio">
            <span class="visual-label">01 / PORTFOLIO</span>
            <div class="visual-content">
              <span class="visual-symbol">B.</span>
              <span class="visual-title">MON PREMIER<br />PORTFOLIO</span>
              <span class="visual-caption">PREMIÈRE EXPÉRIENCE WEB</span>
            </div>
            <span class="visual-number">2025</span>
          </div>

          <div class="project-info">
            <div class="project-meta">
              <span>Portfolio personnel</span>
              <span>Webdesign</span>
            </div>
            <h3>Mon ancien portfolio</h3>
            <p>
              Une première expérience dans la création d'un portfolio web
              pour présenter mon univers et mes réalisations.
            </p>
            <a
              href="https://benjidragonn.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
            >
              Visiter le site <span>↗</span>
            </a>
          </div>
        </article>

        <!-- NOMAD -->
        <article class="project-card">
          <div class="project-visual nomad">
            <span class="visual-label">02 / E-COMMERCE</span>
            <div class="visual-content">
              <span class="visual-symbol">N.</span>
              <span class="visual-title">NOMAD</span>
              <span class="visual-caption">STRATOS 20 — PRODUCT EXPERIENCE</span>
            </div>
            <span class="visual-number">PROJET ÉCOLE</span>
          </div>

          <div class="project-info">
            <div class="project-meta">
              <span>Maquette e-commerce</span>
              <span>Webdesign</span>
            </div>
            <h3>NOMAD — Stratos 20</h3>
            <p>
              Conception d'une maquette de site e-commerce pour présenter
              un sac à dos innovant, avec une approche centrée sur le produit.
            </p>
            <span class="project-status">Projet scolaire</span>
          </div>
        </article>

        <!-- Projet Figma -->
        <article class="project-card">
          <div class="project-visual figma">
            <span class="visual-label">03 / UI & UX</span>
            <div class="visual-content">
              <span class="visual-symbol">F.</span>
              <span class="visual-title">FIGMA<br />PROJECT</span>
              <span class="visual-caption">INTERFACE & EXPÉRIENCE UTILISATEUR</span>
            </div>
            <span class="visual-number">VISUELS À VENIR</span>
          </div>

          <div class="project-info">
            <div class="project-meta">
              <span>Projet scolaire</span>
              <span>UI / UX</span>
            </div>
            <h3>Projet Figma</h3>
            <p>
              Un projet de conception d'interface réalisé sur Figma.
              Les visuels et les détails seront ajoutés prochainement.
            </p>
            <span class="project-status">Présentation à venir</span>
          </div>
        </article>

        <!-- Nouveau portfolio -->
        <article class="project-card">
          <div class="project-visual new-portfolio">
            <span class="visual-label">04 / DÉVELOPPEMENT WEB</span>
            <div class="visual-content">
              <span class="visual-symbol">B.</span>
              <span class="visual-title">PORTFOLIO<br />NEXT VERSION</span>
              <span class="visual-caption">NUXT — DESIGN & DÉVELOPPEMENT</span>
            </div>
            <span class="visual-number">EN COURS</span>
          </div>

          <div class="project-info">
            <div class="project-meta">
              <span>Portfolio personnel</span>
              <span>Nuxt</span>
            </div>
            <h3>Mon nouveau portfolio</h3>
            <p>
              Création d'un portfolio personnalisé avec Nuxt,
              intégrant une interface moderne, un thème clair et sombre
              et une présentation de mes réalisations.
            </p>
            <span class="project-status">Projet en cours</span>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>

<style scoped>
.webdesign-page {
  min-height: 100vh;
  padding: 100px 8% 120px;
}

.hero {
  max-width: 850px;
  margin-bottom: 100px;
}

.eyebrow {
  display: inline-block;
  color: #9b83ff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  margin-bottom: 22px;
}

.hero h1 {
  font-size: clamp(42px, 7vw, 76px);
  line-height: 1.08;
  letter-spacing: -3px;
  margin: 0 0 25px;
}

.hero h1 span {
  color: #9b83ff;
}

.hero p {
  max-width: 650px;
  color: var(--text-secondary);
  font-size: 16px;
  line-height: 1.8;
}

.section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 20px;
  margin-bottom: 35px;
}

.section-heading h2 {
  font-size: clamp(25px, 4vw, 36px);
  margin: 0;
}

.project-count {
  color: var(--text-secondary);
  font-size: 11px;
  letter-spacing: 2px;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 38px 28px;
}

.project-card {
  min-width: 0;
}

.project-visual {
  position: relative;
  min-height: 300px;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid rgba(155, 131, 255, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  transition: transform 0.35s ease, border-color 0.35s ease;
}

.project-card:hover .project-visual {
  transform: translateY(-5px);
  border-color: rgba(155, 131, 255, 0.65);
}

.project-visual::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(circle at 50% 45%, rgba(116, 83, 255, 0.28), transparent 55%),
    linear-gradient(135deg, rgba(16, 22, 45, 0.95), rgba(8, 11, 24, 0.98));
}

.old-portfolio::before {
  background:
    radial-gradient(circle at 75% 25%, rgba(0, 170, 255, 0.25), transparent 40%),
    linear-gradient(135deg, #111d32, #080d19);
}

.nomad::before {
  background:
    radial-gradient(circle at 50% 50%, rgba(0, 190, 160, 0.2), transparent 55%),
    linear-gradient(135deg, #102a2b, #071416);
}

.figma::before {
  background:
    radial-gradient(circle at 50% 50%, rgba(155, 83, 255, 0.3), transparent 55%),
    linear-gradient(135deg, #241537, #100b20);
}

.new-portfolio::before {
  background:
    radial-gradient(circle at 70% 30%, rgba(50, 120, 255, 0.3), transparent 45%),
    linear-gradient(135deg, #17122f, #080d20);
}

.visual-label,
.visual-number {
  position: absolute;
  color: rgba(255, 255, 255, 0.65);
  font-size: 9px;
  letter-spacing: 2px;
}

.visual-label {
  top: 22px;
  left: 22px;
}

.visual-number {
  right: 22px;
  bottom: 22px;
}

.visual-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: white;
}

.visual-symbol {
  color: #a995ff;
  font-size: 34px;
  font-weight: 800;
  margin-bottom: 15px;
}

.visual-title {
  font-size: clamp(25px, 4vw, 42px);
  font-weight: 800;
  letter-spacing: 3px;
  line-height: 1.1;
}

.visual-caption {
  margin-top: 17px;
  color: rgba(255, 255, 255, 0.65);
  font-size: 9px;
  letter-spacing: 2px;
}

.project-info {
  padding: 22px 3px 0;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  color: #9b83ff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.project-info h3 {
  margin: 15px 0 10px;
  font-size: 23px;
}

.project-info p {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.8;
  margin: 0 0 18px;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--text-primary);
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  transition: color 0.2s ease;
}

.project-link:hover {
  color: #9b83ff;
}

.project-link span {
  font-size: 17px;
}

.project-status {
  display: inline-block;
  color: var(--text-secondary);
  font-size: 11px;
  border: 1px solid var(--border-color);
  border-radius: 30px;
  padding: 7px 12px;
}

@media (max-width: 850px) {
  .webdesign-page {
    padding: 80px 6%;
  }

  .projects-grid {
    gap: 30px 20px;
  }

  .project-visual {
    min-height: 240px;
  }
}

@media (max-width: 600px) {
  .webdesign-page {
    padding: 65px 6% 90px;
  }

  .hero {
    margin-bottom: 65px;
  }

  .hero h1 {
    letter-spacing: -2px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 38px;
  }

  .project-visual {
    min-height: 250px;
  }

  .section-heading {
    align-items: start;
  }
}
</style>
