
<template>
  <main class="video-page">
    <section class="hero">
      <span class="eyebrow">MES CRÉATIONS AUDIOVISUELLES</span>
      <h1>Vidéo <span>& Motion Design.</span></h1>
      <p>
        À travers TATSU_RID3R, je partage ma passion pour la moto,
        mon univers visuel et mes créations de contenu sur les réseaux sociaux.
      </p>

      <div class="social-links">
        <a href="https://www.tiktok.com/@tatsu_rid3r" target="_blank" rel="noopener noreferrer">
          TikTok ↗
        </a>
        <a href="https://www.instagram.com/tatsu_rid3r/" target="_blank" rel="noopener noreferrer">
          Instagram ↗
        </a>
      </div>
    </section>

    <section class="gallery-section">
      <div class="section-heading">
        <div>
          <span class="eyebrow">TATSU_RID3R</span>
          <h2>Mes publications</h2>
        </div>
        <span class="project-count">03 PUBLICATIONS</span>
      </div>

      <div class="publications-grid">
        <a
          class="publication-card"
          href="https://www.instagram.com/p/Dfm9GZIouHi/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="publication-image">
            <img
              src="/images/projects/video/publication-1.jpg"
              alt="Portrait rapproché avec casque de moto et Kawasaki verte"
            />
            <span class="platform">INSTAGRAM ↗</span>
          </div>
          <div class="publication-info">
            <span class="publication-number">PUBLICATION 01</span>
            <h3>Regards & passion</h3>
            <p>Un instant capturé autour de mon univers moto.</p>
            <span class="view-link">Voir la publication ↗</span>
          </div>
        </a>

        <a
          class="publication-card"
          href="https://www.instagram.com/p/DfFjxHNIe0t/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="publication-image">
            <img
              src="/images/projects/video/publication-2.jpg"
              alt="Motard sur sa Kawasaki Ninja verte au coucher du soleil"
            />
            <span class="platform">INSTAGRAM ↗</span>
          </div>
          <div class="publication-info">
            <span class="publication-number">PUBLICATION 02</span>
            <h3>Ride & liberté</h3>
            <p>Une photographie qui reflète ma passion pour la route.</p>
            <span class="view-link">Voir la publication ↗</span>
          </div>
        </a>

        <a
          class="publication-card"
          href="https://www.instagram.com/p/Db6vFYCiKXj/?img_index=1"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="publication-image">
            <img
              src="/images/projects/video/publication-3.jpg"
              alt="Motard près de sa Kawasaki verte et d'un cheval"
            />
            <span class="platform">INSTAGRAM ↗</span>
          </div>
          <div class="publication-info">
            <span class="publication-number">PUBLICATION 03</span>
            <h3>Un univers à part</h3>
            <p>Une rencontre entre passion moto et univers personnel.</p>
            <span class="view-link">Voir la publication ↗</span>
          </div>
        </a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.video-page {
  min-height: 100vh;
  padding: 100px 8% 120px;
}

.hero {
  max-width: 850px;
  margin-bottom: 85px;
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

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 28px;
}

.social-links a {
  color: var(--text-primary);
  text-decoration: none;
  border: 1px solid var(--border-color);
  border-radius: 30px;
  padding: 10px 18px;
  font-size: 13px;
  transition: 0.25s ease;
}

.social-links a:hover {
  border-color: #9b83ff;
  color: #9b83ff;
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

.publications-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 26px;
}

.publication-card {
  min-width: 0;
  color: var(--text-primary);
  text-decoration: none;
  display: block;
}

.publication-image {
  position: relative;
  aspect-ratio: 3 / 4;
  overflow: hidden;
  border-radius: 15px;
  border: 1px solid rgba(155, 131, 255, 0.2);
  background: #10101a;
}

.publication-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: transform 0.45s ease;
}

.publication-card:hover .publication-image img {
  transform: scale(1.045);
}

.platform {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 8px 12px;
  border-radius: 30px;
  background: rgba(10, 10, 20, 0.8);
  color: white;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
  backdrop-filter: blur(8px);
}

.publication-info {
  padding: 20px 3px 0;
}

.publication-number {
  color: #9b83ff;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.publication-info h3 {
  font-size: 21px;
  margin: 12px 0 8px;
}

.publication-info p {
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.7;
  margin: 0 0 16px;
}

.view-link {
  color: var(--text-primary);
  font-size: 12px;
  font-weight: 700;
  transition: color 0.2s ease;
}

.publication-card:hover .view-link {
  color: #9b83ff;
}

@media (max-width: 850px) {
  .video-page {
    padding: 80px 6%;
  }

  .publications-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px 20px;
  }
}

@media (max-width: 550px) {
  .video-page {
    padding: 65px 6% 90px;
  }

  .hero {
    margin-bottom: 65px;
  }

  .hero h1 {
    letter-spacing: -2px;
  }

  .publications-grid {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  .section-heading {
    align-items: start;
  }
}
</style>
