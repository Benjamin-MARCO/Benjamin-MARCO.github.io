// Apparition au scroll
// Tout élément qui a la classe "reveal" s'anime quand il entre dans l'écran.
// Les styles sont dans app/assets/css/main.css.
export default defineNuxtPlugin((nuxtApp) => {
  const STAGGER = 90 // décalage (ms) entre éléments qui apparaissent ensemble
  const MAX_STEPS = 6 // évite des délais trop longs sur les grandes grilles

  // On attend la fin de l'hydratation avant de toucher au DOM
  nuxtApp.hook('app:mounted', () => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top ||
              a.boundingClientRect.left - b.boundingClientRect.left
          )

        visible.forEach((entry, index) => {
          const el = entry.target as HTMLElement
          el.style.setProperty(
            '--reveal-delay',
            `${Math.min(index, MAX_STEPS) * STAGGER}ms`
          )
          el.classList.add('is-visible')
          observer.unobserve(el)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    )

    const seen = new WeakSet<Element>()

    const scan = () => {
      document
        .querySelectorAll<HTMLElement>('.reveal:not(.is-visible)')
        .forEach((el) => {
          if (seen.has(el)) return
          seen.add(el)
          observer.observe(el)
        })
    }

    scan()

    // Nouvelles pages, filtres, "Voir plus"... : on observe aussi ce qui apparaît après
    let queued = false
    new MutationObserver(() => {
      if (queued) return
      queued = true
      requestAnimationFrame(() => {
        queued = false
        scan()
      })
    }).observe(document.body, { childList: true, subtree: true })
  })
})
