<template>
  <section class="container" id="experience">
    <div class="card fade-in-up">
      <h2 class="section-title">Experience</h2>
      <div class="card-list" style="margin-top:1.5rem;">
        <div v-for="item in experience" :key="item.id" class="card">
          <h3>{{ item.title }}</h3>
          <p class="text-muted">{{ item.company }} • {{ item.period }}</p>
          <p class="text-muted">{{ item.details }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import experience from '../data/experience.js'
</script>
