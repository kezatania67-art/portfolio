<template>
  <article class="project-card reveal" v-intersect.once>

    <!-- IMAGE WRAPPER -->
    <div class="image-wrapper">
      <img :src="project.image" :alt="project.title" />

      <!-- hover overlay -->
      <div class="overlay">
        <a :href="project.link" target="_blank">
          View Project →
        </a>
      </div>
    </div>

    <!-- CONTENT -->
    <div class="content">

      <h3>{{ project.title }}</h3>

      <p class="desc">
        {{ project.description }}
      </p>

      <!-- TAGS -->
      <div class="tags">
        <span
          v-for="tag in project.tags"
          :key="tag"
          class="tag"
        >
          {{ tag }}
        </span>
      </div>

      <!-- ACTION BUTTON -->
      <a
        :href="project.link"
        target="_blank"
        class="btn"
      >
        View Details
      </a>

    </div>

    <!-- GLOW EFFECT -->
    <div class="glow"></div>

  </article>
</template>

<script setup>
defineProps({
  project: {
    type: Object,
    required: true
  }
});
</script>

<style scoped>
/* ================= CARD ================= */
.project-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 20px 50px rgba(0,0,0,0.15);
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}

/* HOVER 3D EFFECT */
.project-card:hover {
  transform: translateY(-10px) rotateX(4deg) rotateY(-4deg);
  box-shadow: 0 30px 80px rgba(0,0,0,0.25);
}

/* IMAGE */
.image-wrapper {
  position: relative;
  overflow: hidden;
  height: 200px;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

/* ZOOM IMAGE ON HOVER */
.project-card:hover img {
  transform: scale(1.1);
}

/* OVERLAY */
.overlay {
  position: absolute;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(0,0,0,0.5);
  opacity: 0;
  transition: 0.4s ease;
}

.overlay a {
  color: white;
  font-weight: bold;
  text-decoration: none;
  padding: 10px 18px;
  border-radius: 30px;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed);
}

/* SHOW OVERLAY ON HOVER */
.project-card:hover .overlay {
  opacity: 1;
}

/* CONTENT */
.content {
  padding: 20px;
}

h3 {
  margin-bottom: 10px;
  font-size: 1.3rem;
}

/* DESCRIPTION */
.desc {
  font-size: 0.95rem;
  opacity: 0.75;
  line-height: 1.5;
}

/* TAGS */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 15px 0;
}

.tag {
  font-size: 0.75rem;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(255,79,163,0.1);
  color: var(--primary);
  transition: 0.3s;
}

.tag:hover {
  transform: scale(1.1);
  background: rgba(255,79,163,0.2);
}

/* BUTTON */
.btn {
  display: inline-block;
  padding: 10px 16px;
  border-radius: 25px;
  text-decoration: none;
  color: white;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed);
  font-weight: 600;
  transition: 0.3s;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 20px rgba(255,79,163,0.3);
}

/* GLOW BORDER EFFECT */
.glow {
  position: absolute;
  inset: -2px;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed, #38bdf8);
  z-index: -1;
  filter: blur(20px);
  opacity: 0;
  transition: 0.4s ease;
}

.project-card:hover .glow {
  opacity: 0.6;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .project-card {
    transform: none !important;
  }
}
</style>