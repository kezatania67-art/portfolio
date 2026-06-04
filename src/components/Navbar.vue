<template>
  <nav :class="['navbar', { scrolled }]">

    <!-- Logo -->
    <div class="logo">
      KEZA <span>TANIA</span>
    </div>

    <!-- Hamburger -->
    <div class="hamburger" @click="toggleMenu">
      <span :class="{ active: menuOpen }"></span>
      <span :class="{ active: menuOpen }"></span>
      <span :class="{ active: menuOpen }"></span>
    </div>

    <!-- Links -->
    <ul :class="['nav-links', { open: menuOpen }]">

      <li>
        <router-link to="/" @click="closeMenu">Home</router-link>
      </li>

      <li>
        <router-link to="/projects" @click="closeMenu">Projects</router-link>
      </li>

      <li>
        <router-link to="/resume" @click="closeMenu">Resume</router-link>
      </li>

      <li>
        <router-link to="/contact" @click="closeMenu">Contact</router-link>
      </li>

      <!-- Theme Toggle -->
      <li class="theme">
        <ThemeToggle />
      </li>

    </ul>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import ThemeToggle from './ThemeToggle.vue'

const menuOpen = ref(false)
const scrolled = ref(false)

const toggleMenu = () => {
  menuOpen.value = !menuOpen.value
}

const closeMenu = () => {
  menuOpen.value = false
}

const handleScroll = () => {
  scrolled.value = window.scrollY > 20
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
/* ================= NAVBAR BASE ================= */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  padding: 18px 10%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 999;

  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(15px);
  transition: all 0.4s ease;
}

/* Dark mode support (uses your global .dark class) */
.dark .navbar {
  background: rgba(15, 23, 42, 0.6);
}

/* Scroll effect */
.navbar.scrolled {
  padding: 12px 10%;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

/* ================= LOGO ================= */
.logo {
  font-size: 1.4rem;
  font-weight: 800;
  letter-spacing: 1px;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.logo span {
  color: var(--primary);
}

.logo:hover {
  transform: scale(1.05);
}

/* ================= LINKS ================= */
.nav-links {
  display: flex;
  align-items: center;
  gap: 25px;
}

.nav-links li {
  list-style: none;
  position: relative;
}

/* Link style */
.nav-links a {
  text-decoration: none;
  font-weight: 500;
  color: var(--text);
  position: relative;
  transition: 0.3s ease;
}

/* Hover underline animation */
.nav-links a::after {
  content: "";
  position: absolute;
  width: 0%;
  height: 2px;
  background: var(--primary);
  left: 0;
  bottom: -5px;
  transition: 0.3s ease;
}

.nav-links a:hover::after {
  width: 100%;
}

.nav-links a:hover {
  color: var(--primary);
}

/* Active route */
.router-link-active {
  color: var(--primary);
}

/* ================= HAMBURGER ================= */
.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
}

.hamburger span {
  width: 28px;
  height: 3px;
  background: var(--text);
  transition: 0.3s ease;
}

/* Animate hamburger */
.hamburger span.active:nth-child(1) {
  transform: rotate(45deg) translateY(8px);
}

.hamburger span.active:nth-child(2) {
  opacity: 0;
}

.hamburger span.active:nth-child(3) {
  transform: rotate(-45deg) translateY(-8px);
}

/* ================= MOBILE ================= */
@media (max-width: 768px) {

  .hamburger {
    display: flex;
  }

  .nav-links {
    position: absolute;
    top: 70px;
    right: 0;
    width: 100%;
    flex-direction: column;
    background: var(--card);
    backdrop-filter: blur(20px);
    padding: 20px;
    transform: translateY(-20px);
    opacity: 0;
    pointer-events: none;
    transition: 0.4s ease;
  }

  .nav-links.open {
    transform: translateY(0);
    opacity: 1;
    pointer-events: all;
  }
}
</style>