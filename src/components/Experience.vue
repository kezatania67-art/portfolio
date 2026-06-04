<script setup>
import { ref } from 'vue'
import experienceData from '../data/experience.js'
const experiences = ref(experienceData)
</script>

<template>
  <div class="exp-container reveal-on-scroll">
    <span class="tagline">// 03. TRACK RECORD</span>
    <h2>Professional Experience</h2>
    
    <div class="timeline">
      <div v-for="(exp, idx) in experiences" :key="idx" class="timeline-item">
        <div class="time-meta">
          <span class="date">{{ exp.date }}</span>
        </div>
        <div class="time-content">
          <h3>{{ exp.role }}</h3>
          <h4>{{ exp.company }}</h4>
          <p>{{ exp.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.exp-container { max-width: 900px; margin: 0 auto; width: 100%; }
.tagline { color: #6366f1; font-weight: 600; font-size: 0.9rem; }
h2 { font-size: 3rem; color: #fff; margin: 1rem 0 3rem 0; font-weight: 800; }
.timeline { border-left: 1px solid #27272a; padding-left: 2.5rem; position: relative; }
.timeline-item { margin-bottom: 3.5rem; position: relative; }
.timeline-item::before { content: ''; position: absolute; left: calc(-2.5rem - 6px); top: 6px; width: 11px; height: 11px; background: #6366f1; border-radius: 50%; box-shadow: 0 0 12px #6366f1; }
.date { color: #a1a1aa; font-weight: 600; font-size: 0.9rem; }
h3 { font-size: 1.4rem; color: #fff; margin: 0.25rem 0; }
h4 { color: #6366f1; font-size: 1rem; font-weight: 500; margin-bottom: 1rem; }
p { color: #71717a; line-height: 1.6; }
</style>