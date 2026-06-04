<template>
  <section class="projects-section" id="projects">

    <!-- HEADER -->
    <div class="header">
      <h2>My Projects</h2>
      <p>
        Some of the things I’ve built using Vue, UI design, and modern web tools.
      </p>
    </div>

    <!-- FILTERS -->
    <div class="filters">

      <input
        v-model="search"
        type="text"
        placeholder="Search projects..."
        class="search"
      />

      <div class="buttons">
        <button
          v-for="cat in categories"
          :key="cat"
          @click="active = cat"
          :class="{ active: active === cat }"
        >
          {{ cat }}
        </button>
      </div>

    </div>

    <!-- GRID -->
    <transition-group name="fade" tag="div" class="grid">

      <ProjectCard
        v-for="(project, index) in filteredProjects"
        :key="project.id"
        :project="project"
        class="card-anim"
        :style="{ animationDelay: index * 0.1 + 's' }"
      />

    </transition-group>

    <!-- EMPTY STATE -->
    <p v-if="filteredProjects.length === 0" class="empty">
      No projects found 😢
    </p>

  </section>
</template>

<script setup>
import { ref, computed } from "vue";
import ProjectCard from "./ProjectCard.vue";

/* ✅ IMAGES */
import img1 from "../assets/images/profile2.png";
import img2 from "../assets/images/profile.jpg";  // 👈 NEW IMAGE USED HERE
import img3 from "../assets/images/profile.jpg";

/* PROJECT DATA */
const projects = ref([
  {
    id: 1,
    title: "Portfolio Website",
    description: "A modern Vue.js portfolio with animations and UI design.",
    category: "Vue",
    image: img1,
    tags: ["Vue", "CSS", "Animation"],
    link: "#"
  },
  {
    id: 2,
    title: "UI Design System",
    description: "Reusable UI components with modern styling.",
    category: "UI",
    image: img2, // 👈 profile2.jpg is used here
    tags: ["UI", "Design", "CSS"],
    link: "#"
  },
  {
    id: 3,
    title: "Fullstack App",
    description: "Vue frontend connected to backend APIs.",
    category: "Fullstack",
    image: img3,
    tags: ["Vue", "API", "Node"],
    link: "#"
  }
]);

const active = ref("All");
const search = ref("");

const categories = ["All", "Vue", "UI", "Fullstack"];

const filteredProjects = computed(() => {
  return projects.value.filter((p) => {
    const matchCategory =
      active.value === "All" || p.category === active.value;

    const matchSearch =
      p.title.toLowerCase().includes(search.value.toLowerCase());

    return matchCategory && matchSearch;
  });
});
</script>

<style scoped>
.projects-section {
  padding: 100px 8%;
}

.header {
  text-align: center;
  margin-bottom: 40px;
}

.header h2 {
  font-size: 2.8rem;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed, #38bdf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 30px;
}

.search {
  padding: 12px 16px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.1);
  background: transparent;
  color: var(--text);
  outline: none;
  width: 250px;
}

.buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

button {
  padding: 10px 16px;
  border-radius: 20px;
  border: none;
  cursor: pointer;
  background: rgba(255,255,255,0.06);
  color: var(--text);
  transition: 0.3s;
}

button:hover {
  transform: translateY(-2px);
}

button.active {
  background: linear-gradient(90deg, #ff4fa3, #7c3aed);
  color: white;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 25px;
}

.card-anim {
  animation: fadeUp 0.6s ease forwards;
  opacity: 0;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.empty {
  text-align: center;
  margin-top: 40px;
  opacity: 0.7;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>