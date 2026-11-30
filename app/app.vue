
<script setup lang="ts">
const theme = useState<'dark' | 'light'>('theme', () => 'dark')

onMounted(() => {
  const savedTheme = localStorage.getItem('portfolio-theme')

  if (savedTheme === 'light' || savedTheme === 'dark') {
    theme.value = savedTheme
  }
})

watch(theme, (newTheme) => {
  if (import.meta.client) {
    localStorage.setItem('portfolio-theme', newTheme)
  }
})


</script>

<template>
  <div :class="['site-wrapper', theme]">
    <ScrollProgress />

    <AppHeader
      :theme="theme"
      @toggle-theme="theme = theme === 'dark' ? 'light' : 'dark'"
    />

    <main>
      <NuxtPage />
    </main>

    <AppFooter />
  </div>
</template>
