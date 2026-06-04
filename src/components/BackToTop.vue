<template>
  <button class="button-primary fade-in-up" @click="scrollTop" style="position:fixed; right:24px; bottom:24px; z-index:10;">Top</button>
</template>

<script setup>
const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
</script>
