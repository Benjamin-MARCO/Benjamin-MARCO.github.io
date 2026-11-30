
<script setup lang="ts">
import { ref } from 'vue'

const email = 'marco.benjamin@outlook.fr'
const formspreeEndpoint = 'https://formspree.io/f/mnpdleap'

const form = ref({
  name: '',
  senderEmail: '',
  subject: '',
  message: ''
})

const isSending = ref(false)
const submissionStatus = ref<'success' | 'error' | ''>('')

const sendMessage = async () => {
  isSending.value = true
  submissionStatus.value = ''

  try {
    const response = await fetch(formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name: form.value.name,
        email: form.value.senderEmail,
        subject: form.value.subject,
        message: form.value.message,
        _subject: `Nouveau message portfolio - ${form.value.subject}`
      })
    })

    if (!response.ok) {
      throw new Error('Erreur lors de l’envoi')
    }

    submissionStatus.value = 'success'

    form.value = {
      name: '',
      senderEmail: '',
      subject: '',
      message: ''
    }
  } catch {
    submissionStatus.value = 'error'
  } finally {
    isSending.value = false
  }
}

useSeoMeta({
  title: 'Contact | Benjamin MARCO',
  description: 'Une idée, un projet ou une collaboration ? Contactez Benjamin MARCO.'
})
</script>

<template>
  <main class="contact-page">
    <div class="contact-glow glow-one"></div>
    <div class="contact-glow glow-two"></div>

    <section class="contact-hero">
      <div class="eyebrow">
        <span class="eyebrow-line"></span>
        CONTACT
      </div>

      <h1>
        Une idée ?
        <span>Parlons-en.</span>
      </h1>

      <p>
        Un projet, une collaboration ou une opportunité professionnelle ?
        N'hésitez pas à me contacter. Je serai ravi d'échanger avec vous.
      </p>
    </section>

    <section class="contact-layout">

      <!-- FORMULAIRE -->
      <div class="form-card">
        <div class="card-heading">
          <div>
            <span class="section-label">01 / FORMULAIRE</span>
            <h2>Envoyez-moi un message.</h2>
          </div>
          <div class="heading-icon">↗</div>
        </div>

        <form @submit.prevent="sendMessage">
          <div class="form-row">
            <div class="form-group">
              <label for="name">Votre nom</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                placeholder="Jean Dupont"
                autocomplete="name"
                required
              />
            </div>

            <div class="form-group">
              <label for="senderEmail">Votre adresse e-mail</label>
              <input
                id="senderEmail"
                v-model="form.senderEmail"
                type="email"
                placeholder="jean@email.com"
                autocomplete="email"
                required
              />
            </div>
          </div>

          <div class="form-group">
            <label for="subject">Sujet de votre message</label>
            <select id="subject" v-model="form.subject" required>
              <option value="" disabled>Choisissez un sujet</option>
              <option value="Projet professionnel">Projet professionnel</option>
              <option value="Collaboration">Collaboration</option>
              <option value="Opportunité professionnelle">Opportunité professionnelle</option>
              <option value="Demande de renseignement">Demande de renseignement</option>
              <option value="Autre demande">Autre demande</option>
            </select>
          </div>

          <div class="form-group">
            <label for="message">Votre message</label>
            <textarea
              id="message"
              v-model="form.message"
              rows="6"
              placeholder="Bonjour Benjamin, je vous contacte au sujet de..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            class="submit-button"
            :disabled="isSending"
          >
            <span>
              {{ isSending ? 'Envoi en cours...' : 'Envoyer mon message' }}
            </span>
            <span class="submit-arrow">↗</span>
          </button>

          <p class="form-status success" v-if="submissionStatus === 'success'">
            Votre message a bien été envoyé ! Merci pour votre prise de contact.
          </p>

          <p class="form-status error" v-if="submissionStatus === 'error'">
            Une erreur est survenue. Veuillez réessayer dans quelques instants.
          </p>

          <p class="form-note">
            <span class="note-dot"></span>
            Votre message sera envoyé directement par le formulaire.
          </p>

        </form>
      </div>

      <!-- MOYENS DE CONTACT -->
      <aside class="contact-sidebar">
        <div class="social-card">
          <span class="section-label">02 / MES RÉSEAUX</span>
          <h2>Retrouvons-nous <span>ailleurs.</span></h2>
          <p class="sidebar-intro">
            Retrouvez-moi sur mes réseaux pour découvrir mes projets et suivre mon univers.
          </p>

          <div class="social-list">
            <a
              href="https://www.linkedin.com/in/marco-benjamin"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link linkedin"
            >
              <span class="social-icon">in</span>
              <span class="social-info">
                <strong>LinkedIn</strong>
                <small>Mon parcours professionnel</small>
              </span>
              <span class="social-arrow">↗</span>
            </a>

            <a
              href="https://www.instagram.com/tatsu_rid3r/"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link instagram"
            >
              <span class="social-icon">◎</span>
              <span class="social-info">
                <strong>Instagram</strong>
                <small>@tatsu_rid3r</small>
              </span>
              <span class="social-arrow">↗</span>
            </a>

            <a
              href="https://www.tiktok.com/@tatsu_rid3r"
              target="_blank"
              rel="noopener noreferrer"
              class="social-link tiktok"
            >
              <span class="social-icon">♪</span>
              <span class="social-info">
                <strong>TikTok</strong>
                <small>@tatsu_rid3r</small>
              </span>
              <span class="social-arrow">↗</span>
            </a>
          </div>
        </div>

        <div class="email-card">
          <span class="section-label">03 / CONTACT DIRECT</span>
          <div class="email-symbol">✉</div>
          <h3>Vous préférez l'e-mail ?</h3>
          <p>Vous pouvez également m'écrire directement.</p>
          <a :href="`mailto:${email}`" class="direct-email">
            {{ email }}
            <span>↗</span>
          </a>
        </div>

        <div class="availability">
          <span class="availability-dot"></span>
          <span>Ouvert aux échanges et collaborations</span>
        </div>
      </aside>
    </section>

    <section class="contact-footer">
      <div class="footer-line"></div>
      <p>Chaque collaboration commence quelque part.</p>
      <span>Et si la prochaine était la nôtre ?</span>
      <div class="footer-signature">BM<span>.</span></div>
    </section>
  </main>
</template>

<style scoped>
.contact-page {
  position: relative;
  isolation: isolate;
  max-width: 1200px;
  min-height: 100vh;
  margin: 0 auto;
  padding: 145px 7% 85px;
  overflow: hidden;
}

.contact-glow {
  position: absolute;
  z-index: -1;
  width: 450px;
  height: 450px;
  border-radius: 50%;
  filter: blur(100px);
  opacity: .14;
  pointer-events: none;
}

.glow-one {
  top: 50px;
  right: -200px;
  background: #765cff;
}

.glow-two {
  top: 550px;
  left: -250px;
  background: #287cff;
}

.contact-hero {
  max-width: 800px;
  margin-bottom: 65px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--accent);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 3px;
  margin-bottom: 25px;
}

.eyebrow-line {
  width: 32px;
  height: 2px;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
}

.contact-hero h1 {
  margin: 0 0 22px;
  font-size: clamp(48px, 7vw, 78px);
  line-height: 1.02;
  letter-spacing: -3px;
}

.contact-hero h1 span {
  display: block;
  color: var(--accent);
  background: linear-gradient(100deg, var(--accent), #668aff, #a277ff);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.contact-hero > p {
  max-width: 600px;
  color: var(--text-secondary);
  font-size: 16px;
  line-height: 1.8;
}

/* DISPOSITION */

.contact-layout {
  display: grid;
  grid-template-columns: 1.35fr .85fr;
  align-items: start;
  gap: 25px;
}

.form-card,
.social-card,
.email-card {
  border: 1px solid var(--border);
  border-radius: 19px;
  background: var(--surface);
  box-shadow: 0 15px 50px rgba(0, 0, 0, .04);
}

.form-card {
  padding: 35px;
}

.card-heading {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  margin-bottom: 32px;
}

.section-label {
  display: block;
  color: var(--accent);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2.5px;
  margin-bottom: 14px;
}

.card-heading h2 {
  margin: 0;
  font-size: 25px;
  letter-spacing: -.7px;
}

.heading-icon {
  display: grid;
  place-items: center;
  width: 43px;
  height: 43px;
  flex-shrink: 0;
  border-radius: 12px;
  color: var(--accent);
  background: var(--accent-soft);
  font-size: 22px;
}

/* CHAMPS DU FORMULAIRE */

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 17px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-bottom: 21px;
}

.form-group label {
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 650;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 15px;
  border: 1px solid var(--border);
  border-radius: 9px;
  outline: none;
  background: var(--background, var(--surface));
  color: var(--text-primary, var(--text));
  font: inherit;
  font-size: 13px;
  transition: border-color .25s ease, box-shadow .25s ease;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-secondary);
  opacity: .7;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.form-group select {
  cursor: pointer;
}

.form-group select option {
  color: #222;
  background: white;
}

.form-group textarea {
  min-height: 145px;
  resize: vertical;
  line-height: 1.7;
}

.submit-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  padding: 16px 19px;
  border: none;
  border-radius: 9px;
  background: linear-gradient(105deg, var(--accent), #596fff);
  color: var(--button-text, #ffffff);
  font-size: 14px;
  font-weight: 750;
  cursor: pointer;
  box-shadow: 0 9px 25px rgba(90, 80, 220, .2);
  transition: transform .25s ease, box-shadow .25s ease;
}

.submit-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 14px 30px rgba(90, 80, 220, .32);
}

.submit-arrow {
  font-size: 19px;
}

.form-note {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 15px 0 0;
  color: var(--text-secondary);
  font-size: 11px;
  line-height: 1.6;
}

.note-dot {
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  margin-top: 5px;
  border-radius: 50%;
  background: var(--accent);
}

/* RÉSEAUX SOCIAUX */

.contact-sidebar {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.social-card,
.email-card {
  padding: 27px;
}

.social-card h2 {
  margin: 0 0 12px;
  font-size: 25px;
  line-height: 1.2;
}

.social-card h2 span {
  color: var(--accent);
}

.sidebar-intro {
  margin: 0 0 25px;
  color: var(--text-secondary);
  font-size: 13px;
  line-height: 1.7;
}

.social-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 13px;
  border: 1px solid var(--border);
  border-radius: 11px;
  color: var(--text-primary, var(--text));
  text-decoration: none;
  transition: transform .25s ease, border-color .25s ease, background .25s ease;
}

.social-link:hover {
  transform: translateX(5px);
  border-color: var(--accent);
  background: var(--accent-soft);
}

.social-icon {
  display: grid;
  place-items: center;
  width: 39px;
  height: 39px;
  flex-shrink: 0;
  border-radius: 10px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 21px;
  font-weight: 800;
}

.linkedin .social-icon {
  font-family: Arial, sans-serif;
  font-size: 20px;
}

.social-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.social-info strong {
  font-size: 13px;
}

.social-info small {
  color: var(--text-secondary);
  font-size: 11px;
}

.social-arrow {
  color: var(--accent);
  font-size: 18px;
}

.email-card {
  position: relative;
  overflow: hidden;
}

.email-symbol {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin: 8px 0 17px;
  border-radius: 12px;
  color: var(--accent);
  background: var(--accent-soft);
  font-size: 21px;
}

.email-card h3 {
  margin: 0 0 8px;
  font-size: 18px;
}

.email-card > p {
  margin: 0 0 17px;
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.direct-email {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--text-primary, var(--text));
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: color .25s ease;
}

.direct-email:hover {
  color: var(--accent);
}

.direct-email span {
  color: var(--accent);
  font-size: 17px;
}

.availability {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 17px;
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--text-secondary);
  font-size: 11px;
}

.availability-dot {
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #35c98a;
  box-shadow: 0 0 10px rgba(53, 201, 138, .6);
}

/* BAS DE PAGE */

.contact-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 95px;
  text-align: center;
}

.footer-line {
  width: 65px;
  height: 2px;
  margin-bottom: 25px;
  background: linear-gradient(90deg, transparent, var(--accent), transparent);
}

.contact-footer p {
  margin: 0 0 10px;
  font-size: 19px;
  font-weight: 700;
}

.contact-footer > span {
  color: var(--text-secondary);
  font-size: 13px;
}

.footer-signature {
  margin-top: 30px;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 900;
  letter-spacing: 2px;
}

.footer-signature span {
  color: var(--accent);
}

/* RESPONSIVE */

@media (max-width: 850px) {
  .contact-page {
    padding-right: 5%;
    padding-left: 5%;
  }

  .contact-layout {
    grid-template-columns: 1fr;
  }

  .contact-sidebar {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }

  .social-card {
    grid-row: span 2;
  }
}

@media (max-width: 600px) {
  .contact-page {
    padding: 115px 6% 65px;
  }

  .contact-hero {
    margin-bottom: 40px;
  }

  .contact-hero h1 {
    font-size: 49px;
    letter-spacing: -2px;
  }

  .contact-hero > p {
    font-size: 14px;
  }

  .form-card {
    padding: 23px 18px;
  }

  .card-heading h2 {
    font-size: 21px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .contact-sidebar {
    display: flex;
  }

  .social-card,
  .email-card {
    padding: 23px 19px;
  }

  .contact-footer {
    margin-top: 70px;
  }

  .contact-footer p {
    max-width: 300px;
    font-size: 17px;
  }
}


/* Couleur du bouton en thème clair */
:global(.site-wrapper.light .submit-button) {
  color: #101a30 !important;
}

:global(.site-wrapper.light .submit-button span) {
  color: #101a30 !important;
}

.submit-button:disabled {
  opacity: .65;
  cursor: not-allowed;
  transform: none;
}

.form-status {
  margin: 15px 0 0;
  padding: 12px 15px;
  border-radius: 9px;
  font-size: 13px;
  line-height: 1.5;
}

.form-status.success {
  color: #16875a;
  background: rgba(53, 201, 138, .12);
  border: 1px solid rgba(53, 201, 138, .3);
}

.form-status.error {
  color: #d94b55;
  background: rgba(217, 75, 85, .1);
  border: 1px solid rgba(217, 75, 85, .3);
}
</style>
