Here is your fully updated **`Skills.vue`** file rewritten to use template translation keys. Just like before, we will separate the text content into the translation dictionary (`i18n.js`) so that changing the language dynamically re-renders everything instantly.

### 📂 1. Update your Translation File

Add these new keys inside your existing `i18n.js` file under a `skills` block:

```javascript
// Add or replace these keys inside your i18n.js file
skills: {
  tagline: '02. COMPETENCIES',
  heading: 'Technical Capabilities' // En Français: 'Capacités Techniques'
}

```

---

### 📂 2. Your Fully Updated Component File: `Skills.vue`

```vue
<script setup>
import { ref } from 'vue'

const skills = ref([
  { name: 'Vue.js / Nuxt 3', level: 92, color: '#41B883' },
  { name: 'JavaScript / TypeScript', level: 95, color: '#3178C6' },
  { name: 'CSS Architecture & Layouts', level: 88, color: '#FF007F' },
  { name: 'UI / UX Responsive Systems', level: 85, color: '#A855F7' }
])
</script>

<template>
  <div class="skills-wrapper">
    <div class="section-title">
      <span class="tagline">{{ $t('skills.tagline') }}</span>
      <h2>{{ $t('skills.heading') }}</h2>
    </div>

    <div class="bento-layout">
      <div 
        v-for="skill in skills" 
        :key="skill.name"
        class="skill-bento-card"
        :style="{ '--accent': skill.color }"
      >
        <div class="card-structure">
          <div class="row-top">
            <h3>{{ skill.name }}</h3>
            <div class="metric-readout">{{ skill.level }}%</div>
          </div>

          <div class="row-bottom">
            <div class="gauge-track">
              <div class="gauge-fill" :style="{ width: skill.level + '%' }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skills-wrapper {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  color: var(--text-primary);
  transition: color 0.4s ease;
}

.section-title {
  margin-bottom: 4rem;
}

.tagline {
  display: block;
  font-family: monospace;
  color: var(--accent);
  letter-spacing: 0.15em;
  margin-bottom: 1rem;
}

h2 {
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 800;
  color: var(--text-primary);
  transition: color 0.4s ease;
}

.bento-layout {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.skill-bento-card {
  background: var(--card-bg);
  border: 1px solid rgba(125, 125, 125, 0.1);
  border-radius: 20px;
  padding: 2.5rem 2rem;
  backdrop-filter: blur(10px);
  transition: background 0.4s ease, border-color 0.4s ease;
}

.card-structure {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.row-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

h3 {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
  transition: color 0.4s ease;
}

.metric-readout {
  font-size: 1.5rem;
  font-weight: 800;
  color: var(--accent);
}

.gauge-track {
  height: 6px;
  background: rgba(125, 125, 125, 0.1);
  border-radius: 4px;
  overflow: hidden;
  position: relative;
}

.gauge-fill {
  height: 100%;
  background: var(--accent);
  border-radius: 4px;
  box-shadow: 0 0 10px var(--accent);
}
</style>

```