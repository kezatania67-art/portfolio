<template>
  <section class="about-section">

    <!-- FLOATING BACKGROUND -->
    <div class="blob blob1"></div>
    <div class="blob blob2"></div>

    <div class="about-wrapper reveal" v-intersect.once>

      <!-- LEFT: TEXT -->
      <div class="about-text">

        <h2>
          About <span>Me</span>
        </h2>

        <p>
          I am a passionate <b>Frontend Developer</b> focused on building
          modern, responsive and visually stunning web applications using
          <span>Vue.js</span>, <span>JavaScript</span>, <span>HTML</span> and
          <span>CSS</span>.
        </p>

        <p>
          I enjoy turning complex problems into simple, beautiful and intuitive
          designs. My goal is to build products that not only work, but feel
          amazing to use.
        </p>

        <!-- STATS -->
        <div class="stats">

          <div class="stat">
            <h3>{{ years }}+</h3>
            <p>Years Learning</p>
          </div>

          <div class="stat">
            <h3>{{ projects }}+</h3>
            <p>Projects</p>
          </div>

          <div class="stat">
            <h3>{{ tools }}+</h3>
            <p>Tools Used</p>
          </div>

        </div>

      </div>

      <!-- RIGHT: CARD -->
      <div class="about-card">

        <h3>What I Do</h3>

        <ul>
          <li>✔ UI/UX Design</li>
          <li>✔ Vue.js Development</li>
          <li>✔ Responsive Web Apps</li>
          <li>✔ API Integration</li>
          <li>✔ Performance Optimization</li>
        </ul>

      </div>

    </div>

  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";

const years = ref(0);
const projects = ref(0);
const tools = ref(0);

onMounted(() => {
  let y = 0;
  let p = 0;
  let t = 0;

  const interval = setInterval(() => {
    if (y < 2) years.value = ++y;
    if (p < 10) projects.value = ++p;
    if (t < 8) tools.value = ++t;

    if (y === 2 && p === 10 && t === 8) {
      clearInterval(interval);
    }
  }, 80);
});
</script>

<style scoped>
/* ================= SECTION ================= */
.about-section {
  position: relative;
  padding: 120px 8%;
  overflow: hidden;
}

/* BACKGROUND BLOBS */
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.5;
  z-index: 0;
  animation: float 10s infinite ease-in-out;
}

.blob1 {
  width: 300px;
  height: 300px;
  background: #ff4fa3;
  top: -50px;
  left: -50px;
}

.blob2 {
  width: 250px;
  height: 250px;
  background: #7c3aed;
  bottom: -60px;
  right: -40px;
}

@keyframes float {
  0% { transform: translateY(0); }
  50% { transform: translateY(-25px); }
  100% { transform: translateY(0); }
}

/* WRAPPER */
.about-wrapper {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 40px;
  align-items: center;
  position: relative;
  z-index: 2;
}

/* TEXT */
.about-text h2 {
  font-size: 3rem;
  margin-bottom: 20px;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed, #38bdf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.about-text h2 span {
  font-weight: 900;
}

.about-text p {
  margin-bottom: 15px;
  line-height: 1.7;
  opacity: 0.85;
}

.about-text span {
  color: #ff4fa3;
  font-weight: 600;
}

/* STATS */
.stats {
  display: flex;
  gap: 20px;
  margin-top: 25px;
  flex-wrap: wrap;
}

.stat {
  flex: 1;
  min-width: 120px;
  padding: 20px;
  border-radius: 16px;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.08);
  text-align: center;
  transition: 0.3s;
}

.stat:hover {
  transform: translateY(-5px);
}

.stat h3 {
  font-size: 1.8rem;
  color: #ff4fa3;
}

/* RIGHT CARD */
.about-card {
  padding: 30px;
  border-radius: 20px;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.1);
  box-shadow: 0 20px 50px rgba(0,0,0,0.15);
}

.about-card h3 {
  margin-bottom: 15px;
}

.about-card ul {
  list-style: none;
  line-height: 2;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .about-wrapper {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .stats {
    justify-content: center;
  }
}
</style>