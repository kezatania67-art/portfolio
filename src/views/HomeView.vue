<template>
  <div class="home-page">

    <!-- Animated Background -->
    <div class="bg-animation">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>

    <!-- Scroll Progress -->
    <div class="progress-bar" :style="{ width: scrollProgress + '%' }"></div>

    <!-- HERO -->
    <section class="section fade-up">
      <Hero />
    </section>

    <!-- ABOUT -->
    <section class="section fade-up delay-1">
      <h2 class="section-title">{{ $t("home.about") }}</h2>
      <About />
    </section>

    <!-- SKILLS -->
    <section class="section fade-up delay-2">
      <h2 class="section-title">{{ $t("home.skills") }}</h2>
      <Skills />
    </section>

    <!-- PROJECTS -->
    <section class="section fade-up delay-3">
      <h2 class="section-title">{{ $t("home.projects") }}</h2>
      <Projects />
    </section>

    <!-- EXPERIENCE -->
    <section class="section fade-up delay-4">
      <h2 class="section-title">{{ $t("home.experience") }}</h2>
      <Experience />
    </section>

    <!-- CONTACT -->
    <section class="section fade-up delay-5">
      <h2 class="section-title">{{ $t("home.contact") }}</h2>
      <Contact />
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";

import Hero from "../components/Hero.vue";
import About from "../components/About.vue";
import Skills from "../components/Skills.vue";
import Projects from "../components/Projects.vue";
import Experience from "../components/Experience.vue";
import Contact from "../components/Contact.vue";

// enable i18n reactivity
useI18n();

const scrollProgress = ref(0);

const updateScroll = () => {
  const scrollTop = window.scrollY;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  scrollProgress.value = (scrollTop / height) * 100;
};

onMounted(() => {
  window.addEventListener("scroll", updateScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateScroll);
});
</script>

<style scoped>
.home-page {
  position: relative;
  overflow-x: hidden;
  background: linear-gradient(135deg, #fff, #fff5fa, #ffe4ef);
}

/* Progress Bar */
.progress-bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 5px;
  z-index: 9999;
  background: linear-gradient(90deg, #ff4fa3, #ff79bd);
  transition: width 0.2s ease;
}

/* Background animation */
.bg-animation {
  position: fixed;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: -1;
}

.bg-animation span {
  position: absolute;
  display: block;
  border-radius: 50%;
  background: rgba(255, 79, 163, 0.08);
  animation: float 18s linear infinite;
}

.bg-animation span:nth-child(1) {
  width: 250px;
  height: 250px;
  left: 5%;
  animation-duration: 20s;
}

.bg-animation span:nth-child(2) {
  width: 180px;
  height: 180px;
  left: 70%;
  animation-duration: 15s;
}

.bg-animation span:nth-child(3) {
  width: 120px;
  height: 120px;
  left: 40%;
  animation-duration: 12s;
}

.bg-animation span:nth-child(4) {
  width: 300px;
  height: 300px;
  left: 85%;
  animation-duration: 22s;
}

@keyframes float {
  0% {
    transform: translateY(100vh) rotate(0deg);
  }
  100% {
    transform: translateY(-120vh) rotate(360deg);
  }
}

/* Sections */
.section {
  min-height: 50vh;
  animation: fadeUp 1.2s ease;
}

.section-title {
  text-align: center;
  font-size: 1.6rem;
  font-weight: 700;
  margin: 30px 0 10px;
  color: #ff4fa3;
  letter-spacing: 1px;
}

.fade-up {
  animation: fadeUp 1.2s ease;
}

.delay-1 { animation-delay: 0.2s; }
.delay-2 { animation-delay: 0.4s; }
.delay-3 { animation-delay: 0.6s; }
.delay-4 { animation-delay: 0.8s; }
.delay-5 { animation-delay: 1s; }

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(60px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .bg-animation span {
    opacity: 0.4;
  }
}
</style>