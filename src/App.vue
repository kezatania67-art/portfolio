<template>
  <div id="app">
    <a class="skip-link" href="#main">Skip to content</a>
    <Navbar />
    <main id="main">
      <router-view />
    </main>
    <Footer />
    <BackToTop />
  </div>
</template>

<script setup>
import Navbar from "./components/Navbar.vue";
import Footer from "./components/Footer.vue";
import BackToTop from "./components/BackToTop.vue";
</script>