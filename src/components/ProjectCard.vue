<script setup>
import { ref } from 'vue'

defineProps({
  project: Object
})

const card = ref(null)
const rotX = ref(0)
const rotY = ref(0)

const trackMove = (e) => {
  const bounding = card.value.getBoundingClientRect()
  const x = e.clientX - bounding.left
  const y = e.clientY - bounding.top
  rotX.value = (bounding.height / 2 - y) / 10
  rotY.value = (x - bounding.width / 2) / 10
}

const clearMove = () => {
  rotX.value = 0
  rotY.value = 0
}
</script>

<template>
  <div 
    ref="card" 
    class="card-3d"
    @mousemove="trackMove" 
    @mouseleave="clearMove"
    :style="{ transform: `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)` }"
  >
    <div class="thumb" :style="{ background: project.color || '#1e1e24' }"></div>
    <div class="meta">
      <h3>{{ project.title }}</h3>
      <p>{{ project.tag }}</p>
    </div>
  </div>
</template>

<style scoped>
.card-3d {
  background: #0b0b0c;
  border: 1px solid #18181b;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  will-change: transform;
  transition: transform 0.1s ease, border-color 0.3s;
}
.card-3d:hover { border-color: #27272a; }
.thumb { height: 220px; width: 100%; opacity: 0.7; transition: transform 0.4s; }
.card-3d:hover .thumb { transform: scale(1.03); }
.meta { padding: 1.5rem; }
h3 { font-size: 1.25rem; color: #fff; margin-bottom: 0.25rem; }
p { color: #71717a; font-size: 0.9rem; }
</style>