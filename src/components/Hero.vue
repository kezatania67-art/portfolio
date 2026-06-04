<template>
  <section class="hero" ref="heroRef">

    <!-- Floating background blobs -->
    <div class="blob blob1"></div>
    <div class="blob blob2"></div>
    <div class="blob blob3"></div>

    <!-- LEFT CONTENT -->
    <div class="hero-content">

      <p class="intro">Hello, I'm</p>

      <h1 class="name">
        KEZA TETA TANIA
      </h1>

      <!-- Typing effect -->
      <h3 class="typing">
        {{ typedText }}<span class="cursor">|</span>
      </h3>

      <p class="description">
        I build modern, responsive and high-performance web applications
        with Vue.js and clean UI design systems.
      </p>

      <!-- Buttons -->
      <div class="buttons">

        <router-link to="/projects" class="btn primary">
          View Projects
        </router-link>

        <a href="/resume.pdf" class="btn secondary">
          Download CV
        </a>

      </div>
    </div>

    <!-- RIGHT IMAGE -->
    <div class="hero-image">
      <div class="image-wrapper">
        <img
          src="/src/assets/images/image1.png"
          alt="Profile"
        />
      </div>
    </div>

  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";

const typedText = ref("");
const text = "Frontend Developer | Vue.js Specialist | UI Designer";

let index = 0;

onMounted(() => {
  const interval = setInterval(() => {
    typedText.value += text[index];
    index++;

    if (index === text.length) {
      clearInterval(interval);
    }
  }, 60);
});
</script>

<style scoped>
/* ================= HERO BASE ================= */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8%;
  position: relative;
  overflow: hidden;
}

/* ================= BACKGROUND BLOBS ================= */
.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.6;
  animation: float 10s infinite ease-in-out;
  z-index: 0;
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
  bottom: -80px;
  right: 20%;
}

.blob3 {
  width: 200px;
  height: 200px;
  background: #38bdf8;
  top: 40%;
  right: -60px;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-30px); }
  100% { transform: translateY(0px); }
}

/* ================= LEFT CONTENT ================= */
.hero-content {
  max-width: 600px;
  z-index: 2;
}

.intro {
  font-size: 1.2rem;
  opacity: 0.7;
}

.name {
  font-size: 3.8rem;
  font-weight: 800;

  background: linear-gradient(90deg, #ff4fa3, #7c3aed, #38bdf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  animation: gradientMove 4s infinite linear;
}

@keyframes gradientMove {
  0% { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(360deg); }
}

/* typing */
.typing {
  font-size: 1.2rem;
  margin: 10px 0;
  color: var(--text);
}

.cursor {
  animation: blink 0.7s infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

.description {
  margin: 18px 0;
  line-height: 1.6;
  opacity: 0.85;
}

/* ================= BUTTONS ================= */
.buttons {
  display: flex;
  gap: 15px;
  margin-top: 20px;
}

.btn {
  padding: 12px 22px;
  border-radius: 30px;
  font-weight: 600;
  text-decoration: none;
  transition: 0.3s ease;
}

/* primary */
.primary {
  background: linear-gradient(90deg, #ff4fa3, #7c3aed);
  color: white;
  box-shadow: 0 10px 25px rgba(255, 79, 163, 0.4);
}

.primary:hover {
  transform: translateY(-3px);
}

/* secondary */
.secondary {
  border: 2px solid var(--primary);
  color: var(--primary);
}

.secondary:hover {
  background: var(--primary);
  color: white;
}

/* ================= IMAGE ================= */
.hero-image {
  z-index: 2;
}

.image-wrapper {
  width: 350px;
  height: 350px;
  border-radius: 50%;
  padding: 10px;

  background: linear-gradient(135deg, #ff4fa3, #7c3aed);
  box-shadow: 0 20px 50px rgba(0,0,0,0.2);

  transition: transform 0.5s ease;
}

.image-wrapper:hover {
  transform: scale(1.05) rotate(2deg);
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

/* ================= RESPONSIVE ================= */
@media (max-width: 900px) {
  .hero {
    flex-direction: column;
    text-align: center;
    gap: 40px;
  }

  .name {
    font-size: 2.8rem;
  }

  .image-wrapper {
    width: 260px;
    height: 260px;
  }

  .buttons {
    justify-content: center;
  }
}
</style>