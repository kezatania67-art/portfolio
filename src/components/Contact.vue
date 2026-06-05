
<template>
  <section class="contact-section" id="contact">

    <div class="header">
      <h2>{{ $t('contact.title') }}</h2>
      <p>{{ $t('contact.subtitle') }}</p>
    </div>

    <div class="contact-wrapper">

      <div class="card form-card">
        <form @submit.prevent="sendMessage">

          <input
            v-model="form.name"
            type="text"
            :placeholder="$t('contact.placeholders.name')"
            required
          />

          <input
            v-model="form.email"
            type="email"
            :placeholder="$t('contact.placeholders.email')"
            required
          />

          <textarea
            v-model="form.message"
            rows="6"
            :placeholder="$t('contact.placeholders.message')"
            required
          ></textarea>

          <button type="submit">
            {{ $t('contact.sendBtn') }}
          </button>

        </form>
      </div>

      <div class="card social-card">
        <h3>{{ $t('contact.connectHeading') }}</h3>

        <a
          href="https://www.instagram.com/keza_taniiia"
          target="_blank"
          class="social instagram"
        >
          📸 Instagram
        </a>

        <a
          href="https://github.com/kezatania67-art"
          target="_blank"
          class="social github"
        >
          💻 GitHub
        </a>

        <div class="social email" @click="copyEmail">
          📧 {{ email }}
        </div>

        <p v-if="copied" class="copied">
          {{ $t('contact.copiedAlert') }}
        </p>

      </div>

    </div>

  </section>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useI18n } from "vue-i18n";

const { t } = useI18n();

const email = "kezatania67@gmail.com";
const copied = ref(false);

const form = reactive({
  name: "",
  email: "",
  message: ""
});

const sendMessage = () => {
  alert(t('contact.successAlert'));

  form.name = "";
  form.email = "";
  form.message = "";
};

const copyEmail = () => {
  navigator.clipboard.writeText(email);
  copied.value = true;

  setTimeout(() => {
    copied.value = false;
  }, 2000);
};
</script>

<style scoped>
/* ================= SECTION ================= */
.contact-section {
  padding: 100px 8%;
}

/* HEADER */
.header {
  text-align: center;
  margin-bottom: 50px;
}

.header h2 {
  font-size: 3rem;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed, #38bdf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header p {
  opacity: 0.7;
  margin-top: 12px;
  font-size: 1.1rem;
}

/* WRAPPER (Expanded size for a bolder layout) */
.contact-wrapper {
  display: grid;
  grid-template-columns: 1.3fr 1fr; /* Refined proportion for the wider box */
  gap: 40px;
  max-width: 1200px; /* Increased from 1000px to expand the layout */
  margin: 0 auto;
}

/* GLASS CARD */
.card {
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 45px; /* Extra internal spacing matches the larger scale */
  box-shadow: 0 25px 55px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* FORM */
form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

input, textarea {
  padding: 16px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: transparent;
  color: var(--text-primary, inherit);
  outline: none;
  font-size: 1rem;
  transition: 0.3s;
}

input:focus,
textarea:focus {
  border-color: #ff4fa3;
  box-shadow: 0 0 12px rgba(255, 79, 163, 0.35);
}

/* BUTTON */
button {
  padding: 16px;
  border: none;
  border-radius: 35px;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed);
  color: white;
  font-weight: bold;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(255, 79, 163, 0.25);
}

/* SOCIAL LINKS */
.social-card h3 {
  margin-bottom: 25px;
  font-size: 1.5rem;
}

.social {
  display: block;
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 14px;
  text-decoration: none;
  color: var(--text-primary, inherit);
  background: rgba(255, 255, 255, 0.04);
  font-size: 1rem;
  transition: 0.3s;
  cursor: pointer;
}

.social:hover {
  transform: translateX(8px);
  background: rgba(255, 79, 163, 0.15);
}

/* COPIED TEXT */
.copied {
  margin-top: 12px;
  color: #38bdf8;
  font-size: 0.95rem;
}

/* RESPONSIVE */
@media (max-width: 950px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
    max-width: 600px;
  }
  
  .card {
    padding: 35px;
  }
}
</style>
