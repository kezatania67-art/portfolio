<script setup>
// Importing all your global UI layout components
import Navbar from './components/Navbar.vue'
import Hero from './components/Hero.vue'
import About from './components/About.vue'
import Skills from './components/Skills.vue'
import Projects from './components/Projects.vue'
import Contact from './components/Contact.vue'
import Footer from './components/Footer.vue'
import BackToTop from './components/BackToTop.vue'
import ThemeToggle from './components/ThemeToggle.vue'
</script>

<template>
  <div class="app-container">
    <Navbar />
    
    <ThemeToggle />
    
    <main>
      <section id="home">
        <Hero />
      </section>
      
      <section id="about">
        <About />
      </section>
      
      <section id="skills">
        <Skills />
      </section>
      
      <section id="projects">
        <Projects />
      </section>
      
      <section id="contact">
        <Contact />
      </section>
    </main>

    <Footer />
    <BackToTop />
  </div>
</template>

<style scoped>
/* High-Fidelity App Shell Layout Rules */
.app-container {
  position: relative;
  width: 100%;
  background-color: #050507; /* Fallback dark theme canvas */
  overflow-x: hidden;
}

/* Ensure sections stack naturally and fill the viewport display correctly */
main section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 8rem 2rem;
  width: 100%;
  box-sizing: border-box;
  position: relative;
}

@media (max-width: 768px) {
  main section {
    padding: 6rem 1rem;
  }
}
</style>