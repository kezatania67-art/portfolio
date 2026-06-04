<script setup>
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()

const changeLang = () => {
  locale.value = locale.value === 'en' ? 'fr' : 'en'
}
</script>

<template>
  <button @click="changeLang" class="lang-btn">
    {{ locale.toUpperCase() }}
  </button>
</template>

<style scoped>
.lang-btn {
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #fff;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
}
.lang-btn:hover { background: rgba(255, 255, 255, 0.05); }
</style>