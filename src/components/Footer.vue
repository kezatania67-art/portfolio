<template>
  <footer class="footer">
    <div class="footer-content">
      <p class="brand">KEZA TETA TANIA</p>
      <p class="copy">© {{ new Date().getFullYear() }} All Rights Reserved. Crafted with Vue.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #060607;
  border-top: 1px solid #18181b;
  padding: 3rem 2rem;
  text-align: center;
}
.footer-content {
  max-width: 1200px;
  margin: 0 auto;
}
.brand {
  font-weight: 700;
  letter-spacing: 0.05em;
  color: #fff;
  margin-bottom: 0.5rem;
}
.copy {
  color: #71717a;
  font-size: 0.9rem;
}
</style>