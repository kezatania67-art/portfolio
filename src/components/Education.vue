<script setup>
const education = [
  { degree: 'BSc in Computer Science', school: 'Global Tech University', date: '2021 — 2025' },
  { degree: 'Advanced Frontend Certification', school: 'Supervised Engineering Lab', date: '2020' }
]
</script>

<template>
  <div class="edu-container reveal-on-scroll">
    <span class="tagline">// 04. KNOWLEDGE BASE</span>
    <h2>Education Background</h2>
    
    <div class="edu-grid">
      <div v-for="(edu, i) in education" :key="i" class="edu-card">
        <span class="date">{{ edu.date }}</span>
        <h3>{{ edu.degree }}</h3>
        <p>{{ edu.school }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.edu-container { max-width: 1200px; margin: 0 auto; width: 100%; }
.tagline { color: #6366f1; font-weight: 600; font-size: 0.9rem; }
h2 { font-size: 3rem; color: #fff; margin: 1rem 0 3rem 0; font-weight: 800; }
.edu-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 2rem; }
.edu-card { background: #0b0b0c; border: 1px solid #18181b; padding: 2.5rem; border-radius: 16px; }
.date { color: #6366f1; font-weight: 600; font-size: 0.85rem; }
h3 { font-size: 1.35rem; color: #fff; margin: 0.5rem 0; }
p { color: #a1a1aa; }
</style>