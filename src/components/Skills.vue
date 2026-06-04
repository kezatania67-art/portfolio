<template>
  <section class="skills">
    <h2>Skills</h2>

    <div class="grid">
      <div class="card">HTML</div>
      <div class="card">CSS</div>
      <div class="card">JavaScript</div>
      <div class="card">Vue.js</div>
      <div class="card">Git</div>
      <div class="card">UI/UX</div>
    </div>
  </section>
</template>

<style scoped>
.skills{
  padding:100px 10%;
  background:#fff5fa;
}

.skills h2{
  text-align:center;
  margin-bottom:40px;
  color:#ff4fa3;
}

.grid{
  display:grid;
  grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
  gap:20px;
}

.card{
  background:white;
  padding:30px;
  border-radius:20px;
  text-align:center;
  font-weight:700;
  box-shadow:0 10px 30px rgba(0,0,0,.08);
}
</style>