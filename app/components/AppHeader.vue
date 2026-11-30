
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

defineProps<{
  theme: 'dark' | 'light'
}>()

defineEmits<{
  'toggle-theme': []
}>()

const menuOpen = ref(false)
const route = useRoute()

const menu = [
  { label: 'Accueil', path: '/' },
  { label: 'À propos', path: '/about' },
  { label: 'Projets', path: '/projects' },
  { label: 'Contact', path: '/contact' }
]

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
    hidden.value = false
  }
)

// Header intelligent : se réduit dès qu'on scrolle, se cache en descendant
// et réapparaît dès qu'on remonte (effet visible sur ordinateur et tablette).
const scrolled = ref(false)
const hidden = ref(false)

let lastY = 0
let ticking = false

function updateHeader() {
  const y = Math.max(window.scrollY, 0)
  const delta = y - lastY

  scrolled.value = y > 24

  if (menuOpen.value || y < 120) {
    hidden.value = false
  } else if (delta > 6) {
    hidden.value = true
  } else if (delta < -6) {
    hidden.value = false
  }

  lastY = y
  ticking = false
}

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(updateHeader)
}

onMounted(() => {
  lastY = window.scrollY
  updateHeader()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <header
    class="site-header"
    :class="{ 'is-scrolled': scrolled, 'is-hidden': hidden }"
    @focusin="hidden = false"
  >
    <NuxtLink to="/" class="logo" @click="menuOpen = false">
      BENJAMIN<span>.</span>
    </NuxtLink>

    <button
      class="menu-toggle"
      :aria-expanded="menuOpen"
      aria-controls="main-navigation"
      :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
      @click="menuOpen = !menuOpen"
    >
      <span v-if="!menuOpen">☰</span>
      <span v-else>×</span>
    </button>

    <nav
      id="main-navigation"
      class="navigation"
      :class="{ 'is-open': menuOpen }"
    >
      <NuxtLink
        v-for="item in menu"
        :key="item.path"
        :to="item.path"
        class="nav-link"
        @click="menuOpen = false"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>

    <button
      class="theme-button"
      @click="$emit('toggle-theme')"
      :aria-label="theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre'"
    >
      {{ theme === 'dark' ? '☀' : '☾' }}
    </button>
  </header>
</template>

