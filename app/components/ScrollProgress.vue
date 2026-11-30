<script setup lang="ts">
// Barre de progression de lecture, fixée tout en haut de l'écran
const progress = ref(0)
const route = useRoute()

let frame = 0
let resizeObserver: ResizeObserver | null = null

function update() {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
  })
}

onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update, { passive: true })

  // La hauteur de la page change (images, "Voir plus"...) : on recalcule
  resizeObserver = new ResizeObserver(update)
  resizeObserver.observe(document.body)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
  resizeObserver?.disconnect()
})

watch(() => route.fullPath, () => nextTick(update))
</script>

<template>
  <div
    class="scroll-progress"
    :class="{ 'is-active': progress > 0.002 }"
    aria-hidden="true"
  >
    <div
      class="scroll-progress-bar"
      :style="{ transform: `scaleX(${progress})` }"
    ></div>
  </div>
</template>

<style scoped>
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 3px;
  z-index: 1100;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.scroll-progress.is-active {
  opacity: 1;
}

.scroll-progress-bar {
  width: 100%;
  height: 100%;
  transform-origin: left center;
  background: var(--gradient-main);
  box-shadow: 0 0 12px rgba(120, 43, 255, 0.7);
  will-change: transform;
}
</style>
