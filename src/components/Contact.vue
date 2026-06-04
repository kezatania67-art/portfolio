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
            rows="5"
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
  // Uses local hook context mapping to pass translated text to functional alerts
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
  margin-bottom: 40px;
}

.header h2 {
  font-size: 2.8rem;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed, #38bdf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header p {
  opacity: 0.7;
  margin-top: 10px;
}

/* WRAPPER */
.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
}

/* GLASS CARD */
.card {
  background: rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
}

/* FORM */
form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

input, textarea {
  padding: 14px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: transparent;
  color: var(--text-primary, inherit);
  outline: none;
  transition: 0.3s;
}

input:focus,
textarea:focus {
  border-color: #ff4fa3;
  box-shadow: 0 0 10px rgba(255, 79, 163, 0.3);
}

/* BUTTON */
button {
  padding: 14px;
  border: none;
  border-radius: 30px;
  background: linear-gradient(90deg, #ff4fa3, #7c3aed);
  color: white;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  transform: translateY(-3px);
}

/* SOCIAL LINKS */
.social {
  display: block;
  padding: 14px;
  margin-bottom: 12px;
  border-radius: 12px;
  text-decoration: none;
  color: var(--text-primary, inherit);
  background: rgba(255, 255, 255, 0.04);
  transition: 0.3s;
  cursor: pointer;
}

.social:hover {
  transform: translateX(6px);
  background: rgba(255, 79, 163, 0.15);
}

/* COPIED TEXT */
.copied {
  margin-top: 10px;
  color: #38bdf8;
  font-size: 0.9rem;
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .contact-wrapper {
    grid-template-columns: 1fr;
  }
}
</style>