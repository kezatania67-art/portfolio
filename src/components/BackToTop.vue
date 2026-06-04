<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const visible = ref(false)
const checkScroll = () => { visible.value = window.scrollY > 400 }

onMounted(() => window.addEventListener('scroll', checkScroll))
onUnmounted(() => window.removeEventListener('scroll', checkScroll))

const scrollToTop = () => { window.scrollTo({ top: 0, behavior: 'smooth' }) }
</script>

<template>
  <button v-show="visible" @click="scrollToTop" class="back-to-top">▲</button>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background: #6366f1;
  color: #fff;
  border: none;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 999;
  font-size: 1rem;
  box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
}
</style>