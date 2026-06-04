<script setup>
import { ref } from 'vue'

// Project array using translation keys for text items
const dynamicProjects = ref([
  { 
    id: 1, 
    titleKey: 'projects.items.p1.title', 
    descKey: 'projects.items.p1.desc', 
    tags: ['Vue 3', 'Vite', 'CSS Grid'] 
  },
  { 
    id: 2, 
    titleKey: 'projects.items.p2.title', 
    descKey: 'projects.items.p2.desc', 
    tags: ['Tailwind', 'JavaScript', 'UI Architecture'] 
  }
])
</script>

<template>
  <div class="projects-wrapper">
    <div class="section-title">
      <span class="tagline">{{ $t('projects.tagline') }}</span>
      <h2>{{ $t('projects.heading') }}</h2>
    </div>

    <div class="projects-grid">
      <div 
        v-for="project in dynamicProjects" 
        :key="project.id" 
        class="project-card"
      >
        <div class="project-info">
          <h3>{{ $t(project.titleKey) }}</h3>
          <p>{{ $t(project.descKey) }}</p>
          
          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag" class="tag-pill">
              {{ tag }}
            </span>
          </div>
        </div>
        
        <div class="project-links">
          <a href="#" class="proj-link live">
            {{ $t('projects.viewProject') }}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
          </a>
          <a href="#" class="proj-link repo">{{ $t('projects.sourceCode') }}</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.projects-wrapper {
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

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
  gap: 2rem;
}

.project-card {
  background: var(--card-bg);
  border: 1px solid rgba(125, 125, 125, 0.1);
  border-radius: 24px;
  padding: 2.5rem;
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2.5rem;
  transition: background 0.4s ease, border-color 0.4s ease, transform 0.4s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: rgba(125, 125, 125, 0.2);
}

.project-info h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 1rem;
}

.project-info p {
  font-size: 1rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag-pill {
  font-size: 0.75rem;
  font-weight: 600;
  background: rgba(125, 125, 125, 0.05);
  border: 1px solid rgba(125, 125, 125, 0.08);
  padding: 0.3rem 0.8rem;
  border-radius: 100px;
  color: var(--text-secondary);
}

.project-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.proj-link {
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: color 0.3s ease, opacity 0.3s ease;
}

.proj-link.live {
  color: var(--accent);
}

.proj-link.repo {
  color: var(--text-primary);
  opacity: 0.6;
}

.proj-link.repo:hover {
  opacity: 1;
}
</style>