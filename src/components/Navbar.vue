The reason your navigation links are rendering raw translation keys like `nav.home` or `nav.about` instead of actual words is a small path mismatch between the template and your updated `i18n.js` configuration file.

In your global localization schema, you nested the navigation text under the key **`navigation`** (i.e., `navigation.home`), but the template code is trying to find them under **`nav`** (i.e., `$t('nav.home')`).

Updating those translation keys inside the `Navbar.vue` file aligns the layout perfectly with your language configuration object, enabling instant transitions when switching between English and French.

### 📁 Updated `Navbar.vue`

```vue
<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

// Track active locale state
const currentLocale = computed(() => locale.value)

// Smooth toggle between English and French
const setLanguage = (lang) => {
  locale.value = lang
}

if (typeof window !== 'undefined') {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 20
  })
}
</script>

<template>
  <nav :class="['navbar-shield', { 'is-glassy': isScrolled }]">
    <div class="navbar-container">
      
      <div class="nav-logo">
        <a href="#home" class="logo-link">
          <span class="logo-accent">&lt;</span>
          Tania
          <span class="logo-accent"> /&gt;</span>
        </a>
      </div>

      <div class="nav-right-grouping">
        
        <div class="nav-links-desktop">
          <a href="#home" class="nav-item">{{ $t('navigation.home') }}</a>
          <a href="#about" class="nav-item">{{ $t('navigation.about') }}</a>
          <a href="#skills" class="nav-item">{{ $t('navigation.skills') }}</a>
          <a href="#projects" class="nav-item">{{ $t('navigation.projects') }}</a>
          <a href="#contact" class="nav-item">{{ $t('navigation.contact') }}</a>
        </div>

        <div class="nav-utilities">
          <div class="language-control-rack">
            <button 
              @click="setLanguage('en')" 
              :class="['lang-pill', { 'active-mode': currentLocale === 'en' }]"
            >
              EN
            </button>
            <button 
              @click="setLanguage('fr')" 
              :class="['lang-pill', { 'active-mode': currentLocale === 'fr' }]"
            >
              FR
            </button>
          </div>
          
          <button 
            @click="isMobileMenuOpen = !isMobileMenuOpen" 
            :class="['mobile-hamburger', { 'is-active': isMobileMenuOpen }]"
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

      </div>

    </div>

    <Transition name="drawer-slide">
      <div v-if="isMobileMenuOpen" class="mobile-drawer-overlay">
        <div class="mobile-drawer-links">
          <a href="#home" @click="isMobileMenuOpen = false" class="mobile-nav-item">{{ $t('navigation.home') }}</a>
          <a href="#about" @click="isMobileMenuOpen = false" class="mobile-nav-item">{{ $t('navigation.about') }}</a>
          <a href="#skills" @click="isMobileMenuOpen = false" class="mobile-nav-item">{{ $t('navigation.skills') }}</a>
          <a href="#projects" @click="isMobileMenuOpen = false" class="mobile-nav-item">{{ $t('navigation.projects') }}</a>
          <a href="#contact" @click="isMobileMenuOpen = false" class="mobile-nav-item">{{ $t('navigation.contact') }}</a>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.navbar-shield {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 80px;
  z-index: 1000;
  background: transparent;
  transition: background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease;
  border-bottom: 1px solid transparent;
}

.navbar-shield.is-glassy {
  background: var(--card-bg);
  backdrop-filter: blur(16px);
  border-color: rgba(125, 125, 125, 0.08);
}

.navbar-container {
  max-width: 1400px;
  height: 100%;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo-link {
  font-size: 1.35rem;
  font-weight: 800;
  text-decoration: none;
  color: var(--text-primary);
  letter-spacing: -0.02em;
}

.logo-accent {
  color: var(--accent);
}

.nav-right-grouping {
  display: flex;
  align-items: center;
  gap: 3.5rem;
}

.nav-links-desktop {
  display: flex;
  gap: 2.5rem;
}

@media (max-width: 768px) {
  .nav-links-desktop {
    display: none;
  }
  .nav-right-grouping {
    gap: 0;
  }
}

.nav-item {
  text-decoration: none;
  color: var(--text-primary);
  opacity: 0.7;
  font-size: 0.95rem;
  font-weight: 500;
  transition: opacity 0.3s ease, color 0.3s ease;
}

.nav-item:hover {
  opacity: 1;
  color: var(--accent);
}

.nav-utilities {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.language-control-rack {
  display: flex;
  background: rgba(125, 125, 125, 0.05);
  border: 1px solid rgba(125, 125, 125, 0.08);
  padding: 2px;
  border-radius: 100px;
}

.lang-pill {
  border: none;
  outline: none;
  background: transparent;
  padding: 0.4rem 0.9rem;
  border-radius: 100px;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--text-primary);
  cursor: pointer;
  transition: background 0.3s cubic-bezier(0.16, 1, 0.3, 1), color 0.3s ease;
}

.lang-pill.active-mode {
  background: var(--text-primary);
  color: var(--bg-color);
}

.mobile-hamburger {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 22px;
  height: 16px;
  background: transparent;
  border: none;
  cursor: pointer;
  z-index: 1010;
}

@media (max-width: 768px) {
  .mobile-hamburger {
    display: flex;
  }
}

.mobile-hamburger span {
  width: 100%;
  height: 2px;
  background: var(--text-primary);
  border-radius: 4px;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.mobile-hamburger.is-active span:nth-child(1) {
  transform: translateY(7px) rotate(45deg);
}

.mobile-hamburger.is-active span:nth-child(2) {
  opacity: 0;
}

.mobile-hamburger.is-active span:nth-child(3) {
  transform: translateY(-7px) rotate(-45deg);
}

.mobile-drawer-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: var(--bg-color);
  z-index: 1005;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-drawer-links {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2.5rem;
}

.mobile-nav-item {
  font-size: 2rem;
  font-weight: 800;
  text-decoration: none;
  color: var(--text-primary);
  transition: color 0.3s ease;
}

.mobile-nav-item:hover {
  color: var(--accent);
}

.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: opacity 0.35s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.drawer-slide-enter-from,
.drawer-slide-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>

```