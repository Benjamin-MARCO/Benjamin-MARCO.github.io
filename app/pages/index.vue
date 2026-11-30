
<script setup lang="ts">
useSeoMeta({
  title: 'Benjamin MARCO | Portfolio',
  description: 'Portfolio de Benjamin MARCO — Communication, marketing et création digitale.'
})
</script>

<template>
  <section class="home">
    <div class="home-content">
      <p class="home-label">PORTFOLIO <span>·</span> 2026</p>

      <h1>
        Bonjour, moi c'est
        <span class="name">Benjamin MARCO.</span>
      </h1>

      <h2>Créativité. Stratégie. Digital.</h2>

      <p class="description">
        Je transforme les idées en expériences visuelles et digitales.
        Découvrez mon univers, mes créations et mes projets.
      </p>

      <div class="actions">
        <NuxtLink to="/projects" class="primary-button">
          Découvrir mes projets <span>↗</span>
        </NuxtLink>

        <NuxtLink to="/about" class="secondary-button">
          En savoir plus
        </NuxtLink>
      </div>
    </div>

    <div class="visual-stage">
      <div class="visual-glow"></div>

      <div class="orbit orbit-one"></div>
      <div class="orbit orbit-two"></div>
      <div class="orbit orbit-three"></div>

      <div class="orb">
        <div class="orb-highlight"></div>
        <div class="orb-core"></div>
      </div>

      <div class="visual-dot dot-one"></div>
      <div class="visual-dot dot-two"></div>
      <div class="visual-dot dot-three"></div>

      <div class="visual-caption">
        <span class="caption-line"></span>
        <div>
          <strong>CREATIVE MINDSET</strong>
          <p>Ideas into experiences.</p>
        </div>
      </div>

      <div class="visual-index">01 / 06</div>
    </div>
  </section>
</template>


<style scoped>
/* =========================================
   1. STRUCTURE DE LA PAGE
========================================= */

.home {
  min-height: 78vh;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  padding: 65px 9%;
  gap: 25px;
  overflow: hidden;
  height: 100vh;
}

.home-content {
  position: relative;
  z-index: 2;
}

/* =========================================
   2. TEXTES
========================================= */

.home-label {
  color: var(--color-purple-light);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 5px;
  margin-bottom: 28px;
}

.home-label span {
  color: var(--text);
}

h1 {
  font-size: clamp(38px, 5vw, 72px);
  line-height: 1.12;
  letter-spacing: -2px;
  margin-bottom: 24px;
}

.name {
  display: block;
  background: var(--gradient-light);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

h2 {
  font-size: clamp(19px, 2vw, 27px);
  font-weight: 500;
  margin-bottom: 22px;
  color: var(--text);
}

.description {
  max-width: 530px;
  line-height: 1.9;
  color: var(--muted);
  font-size: 15px;
  margin-bottom: 35px;
}

/* =========================================
   3. BOUTONS ET ACTIONS
========================================= */

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.primary-button span {
  margin-left: 12px;
}


/* =========================================
   5. VISUEL 3D
========================================= */

.visual-stage {
  position: relative;
  width: 100%;
  max-width: 520px;
  aspect-ratio: 1;
  margin: auto;
  display: flex;
  justify-content: center;
  align-items: center;
  perspective: 900px;
}

.visual-glow {
  position: absolute;
  width: 65%;
  height: 65%;
  border-radius: 50%;
  background: var(--color-purple);
  filter: blur(100px);
  opacity: 0.23;
}

/* Sphère */

.orb {
  position: relative;
  width: 43%;
  aspect-ratio: 1;
  border-radius: 50%;

  background:
    radial-gradient(
      circle at 30% 23%,
      #ffffff 0%,
      #d9c8ff 5%,
      transparent 22%
    ),
    radial-gradient(
      circle at 35% 30%,
      #a78bfa 0%,
      var(--color-purple) 30%,
      #253B9B 65%,
      #050b1b 90%
    );

  box-shadow:
    inset -20px -25px 45px rgba(0, 0, 0, 0.8),
    inset 10px 10px 30px rgba(255, 255, 255, 0.35),
    0 0 55px rgba(120, 43, 255, 0.35);

  animation: float 6s ease-in-out infinite;
  z-index: 2;
}

.orb-highlight {
  position: absolute;
  top: 12%;
  left: 17%;
  width: 23%;
  height: 10%;
  border-radius: 50%;
  background: white;
  filter: blur(12px);
  transform: rotate(-35deg);
  opacity: 0.8;
}

.orb-core {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Orbites */

.orbit {
  position: absolute;
  width: 78%;
  height: 32%;
  border: 1px solid rgba(91, 160, 255, 0.55);
  border-radius: 50%;
  transform: rotate(-30deg);
}

.orbit-one {
  animation: rotate-one 12s linear infinite;
}

.orbit-two {
  width: 90%;
  height: 42%;
  transform: rotate(55deg);
  border-color: rgba(91, 160, 255, 0.3);
  animation: rotate-two 16s linear infinite;
}

.orbit-three {
  width: 68%;
  height: 25%;
  transform: rotate(90deg);
  border-color: rgba(255, 255, 255, 0.22);
}

/* Points lumineux */

.visual-dot {
  position: absolute;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-blue-light);
  box-shadow: 0 0 20px var(--color-purple);
  z-index: 3;
}

.dot-one {
  top: 20%;
  left: 25%;
}

.dot-two {
  bottom: 24%;
  right: 19%;
}

.dot-three {
  top: 28%;
  right: 17%;
  width: 5px;
  height: 5px;
}

/* Légende du visuel */

.visual-caption {
  position: absolute;
  bottom: 12%;
  left: 3%;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 10px;
  letter-spacing: 2px;
}

.caption-line {
  width: 28px;
  height: 1px;
  background: var(--color-purple);
}

.visual-caption strong {
  color: var(--color-purple-light);
}

.visual-caption p {
  color: var(--muted);
  margin-top: 6px;
  letter-spacing: 0;
}

.visual-index {
  position: absolute;
  bottom: 12%;
  right: 3%;
  font-size: 11px;
  color: var(--muted);
}

/* =========================================
   6. ANIMATIONS
========================================= */

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotateY(-12deg);
  }

  50% {
    transform: translateY(-18px) rotateY(12deg);
  }
}

@keyframes rotate-one {
  from {
    transform: rotate(-30deg);
  }

  to {
    transform: rotate(330deg);
  }
}

@keyframes rotate-two {
  from {
    transform: rotate(55deg);
  }

  to {
    transform: rotate(-305deg);
  }
}

/* =========================================
   7. RESPONSIVE TABLETTE
========================================= */

@media (max-width: 850px) {
  .home {
    grid-template-columns: 1fr;
    padding: 70px 7%;
  }

  .visual-stage {
    max-width: 420px;
    margin-top: 15px;
  }

}

/* =========================================
   8. RESPONSIVE MOBILE
========================================= */

@media (max-width: 500px) {
  .home {
    padding: 55px 6%;
  }

  h1 {
    letter-spacing: -1px;
  }

  .visual-stage {
    width: 110%;
    margin-left: -5%;
  }

  .primary-button,
  .secondary-button {
    padding: 14px 16px;
  }
}


/* =========================================
   RESPONSIVE AVANCÉ — PAGE D'ACCUEIL
========================================= */

/* TABLETTE PAYSAGE ET PETIT PC */

@media (min-width: 851px) and (max-width: 1100px) {
  .home {
    grid-template-columns: 1fr 0.85fr;
    padding: 60px 5%;
    gap: 15px;
  }

  h1 {
    font-size: clamp(40px, 5vw, 56px);
  }

  .description {
    font-size: 14px;
  }

  .visual-stage {
    max-width: 420px;
  }

}

/* TABLETTE PORTRAIT */

@media (min-width: 600px) and (max-width: 850px) {
  .home {
    padding: 65px 7%;
    gap: 10px;
  }

  h1 {
    font-size: clamp(48px, 7vw, 62px);
  }

  .description {
    max-width: 600px;
  }

  .visual-stage {
    max-width: 390px;
  }
}

/* TÉLÉPHONE VERTICAL */

@media (max-width: 599px) {
  .home {
    min-height: auto;
    padding: 55px 6% 35px;
    gap: 5px;
  }

  .home-label {
    font-size: 10px;
    letter-spacing: 4px;
    margin-bottom: 20px;
  }

  h1 {
    font-size: clamp(36px, 9vw, 48px);
    line-height: 1.12;
    margin-bottom: 20px;
  }

  h2 {
    font-size: 19px;
    margin-bottom: 15px;
  }

  .description {
    font-size: 14px;
    line-height: 1.8;
    margin-bottom: 25px;
  }

  .actions {
    gap: 10px;
  }

  .primary-button,
  .secondary-button {
    padding: 13px 15px;
    font-size: 12px;
  }

  .visual-stage {
    max-width: 360px;
    margin-top: 15px;
  }

}

/* TÉLÉPHONE HORIZONTAL */

@media (max-width: 844px)
  and (max-height: 390px)
  and (orientation: landscape) {

  .home {
    min-height: auto;
    grid-template-columns: 1.1fr 0.9fr;
    align-items: center;
    padding: 25px 6%;
    gap: 15px;
  }

  .home-label {
    font-size: 9px;
    margin-bottom: 12px;
  }

  h1 {
    font-size: clamp(28px, 5vw, 40px);
    letter-spacing: -1px;
    margin-bottom: 12px;
  }

  h2 {
    font-size: 16px;
    margin-bottom: 10px;
  }

  .description {
    font-size: 11px;
    line-height: 1.6;
    margin-bottom: 15px;
  }

  .primary-button,
  .secondary-button {
    padding: 10px 13px;
    font-size: 11px;
  }

  .visual-stage {
    max-width: 300px;
  }


}

/* GRAND ÉCRAN */

@media (min-width: 1600px) {
  .home {
    max-width: 1800px;
    margin: auto;
    padding-left: 10%;
    padding-right: 10%;
  }

  h1 {
    font-size: 78px;
  }

  .visual-stage {
    max-width: 580px;
  }
}


/* =========================================
   ANIMATION D'ENTRÉE (apparition en cascade)
========================================= */

@keyframes hero-rise {
  from {
    opacity: 0;
    translate: 0 28px;
  }
}

@keyframes stage-in {
  from {
    opacity: 0;
    scale: 0.9;
  }
}

/* Chaque élément du texte arrive l'un après l'autre */
.home-content > * {
  animation: hero-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

.home-content > :nth-child(1) { animation-delay: 0.1s; }
.home-content > :nth-child(2) { animation-delay: 0.22s; }
.home-content > :nth-child(3) { animation-delay: 0.34s; }
.home-content > :nth-child(4) { animation-delay: 0.46s; }
.home-content > :nth-child(5) { animation-delay: 0.58s; }

/* L'orbe apparaît juste après le texte */
.visual-stage {
  animation: stage-in 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.3s backwards;
}

@media (prefers-reduced-motion: reduce) {
  .home-content > *,
  .visual-stage {
    animation-delay: 0s;
  }
}
</style>
