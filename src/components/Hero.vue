<script setup>
import portfolioPhoto from '../assets/images/image1.png'
</script>

<template>
  <section id="home" class="hero-section">
    <div class="hero-ambient-glow"></div>

    <div class="hero-wrapper">
      <div class="hero-grid-layout">
        
        <div class="hero-content-stack">
          <div class="role-badge-container">
            <span class="role-badge-text">{{ $t('hero.role') }}</span>
          </div>

          <h1 class="hero-main-title">
            KEZA TETA TANIA <span class="gradient-text">Portfolio</span>
          </h1>

          <p class="hero-subtitle">
            {{ $t('hero.sub') }}
          </p>

          <div class="hero-action-row">
            <a href="#about" class="hero-cta-btn">
              <span class="btn-text">{{ $t('hero.action') }}</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                stroke-width="2.5" 
                stroke-linecap="round" 
                stroke-linejoin="round" 
                class="btn-arrow"
              >
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
        </div>

        <div class="hero-image-pane">
          <div class="avatar-frame-mask">
            <div class="status-indicator">
              <span class="status-dot"></span>
              <span class="status-ping"></span>
            </div>
            <div class="avatar-ambient-backlight"></div>
            <img 
              :src="portfolioPhoto" 
              alt="Keza Teta Tania" 
              class="hero-avatar-canvas"
            />
          </div>
        </div>

      </div>
    </div>
    
    <div class="hero-bottom-divider"></div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  width: 100%;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background-color: transparent;
  padding-top: 80px;
}
.hero-ambient-glow {
  position: absolute;
  top: -10%;
  left: 50%;
  transform: translateX(-50%);
  width: clamp(400px, 60vw, 900px);
  height: clamp(400px, 60vw, 900px);
  background: radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(168, 85, 247, 0.04) 50%, transparent 100%);
  filter: blur(80px);
  z-index: 1;
  pointer-events: none;
}
.hero-wrapper {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  z-index: 5;
}
.hero-grid-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 4rem;
  align-items: center;
}
@media (max-width: 992px) {
  .hero-grid-layout {
    grid-template-columns: 1fr;
    gap: 3.5rem;
    text-align: center;
  }
}
.hero-content-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
@media (max-width: 992px) {
  .hero-content-stack {
    align-items: center;
  }
}
.role-badge-container {
  display: inline-flex;
  align-items: center;
  background: rgba(125, 125, 125, 0.05);
  border: 1px solid rgba(125, 125, 125, 0.08);
  padding: 0.5rem 1.2rem;
  border-radius: 100px;
  margin-bottom: 2rem;
  backdrop-filter: blur(8px);
}
.role-badge-text {
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-primary);
}
.hero-main-title {
  font-size: clamp(2.4rem, 4.8vw, 4.2rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: var(--text-primary);
  margin-bottom: 2rem;
}
.gradient-text {
  background: linear-gradient(135deg, #6366f1, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.hero-subtitle {
  font-size: clamp(1.1rem, 1.8vw, 1.25rem);
  color: var(--text-secondary);
  line-height: 1.7;
  max-width: 680px;
  opacity: 0.9;
  margin-bottom: 3.5rem;
}
.hero-action-row {
  display: flex;
  align-items: center;
}
.hero-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1.1rem 2.4rem;
  background: var(--text-primary);
  color: var(--bg-color);
  text-decoration: none;
  font-weight: 700;
  font-size: 1rem;
  border-radius: 100px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, background 0.3s ease;
}
.btn-arrow {
  width: 18px;
  height: 18px;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}
.hero-cta-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 40px rgba(99, 102, 241, 0.2);
  background: var(--accent);
  color: #ffffff;
}
.hero-cta-btn:hover .btn-arrow {
  transform: translateX(4px);
}
.hero-image-pane {
  display: flex;
  justify-content: center;
  align-items: center;
}
.avatar-frame-mask {
  position: relative;
  width: min(320px, 65vw);
  height: min(320px, 65vw);
  border-radius: 50%;
  border: 3px solid rgba(125, 125, 125, 0.12);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.25);
  background: rgba(15, 15, 20, 0.3);
  transition: border-color 0.4s ease, box-shadow 0.4s ease;
}
.avatar-frame-mask:hover {
  border-color: rgba(99, 102, 241, 0.4);
  box-shadow: 0 30px 70px rgba(99, 102, 241, 0.15);
}
.status-indicator {
  position: absolute;
  top: 14%;
  right: 14%;
  width: 16px;
  height: 16px;
  z-index: 10;
}
.status-dot {
  display: block;
  width: 100%;
  height: 100%;
  background-color: #10b981;
  border-radius: 50%;
  border: 2px solid var(--bg-color, #0b0b0f);
}
.status-ping {
  position: absolute;
  inset: 0;
  background-color: #10b981;
  border-radius: 50%;
  animation: dynamicPulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  z-index: -1;
  opacity: 0.75;
}
@keyframes dynamicPulse {
  0% { transform: scale(1); opacity: 0.8; }
  70%, 100% { transform: scale(2.4); opacity: 0; }
}
.avatar-ambient-backlight {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.15));
  border-radius: 50%;
  z-index: 1;
}
.hero-avatar-canvas {
  position: relative;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  z-index: 2;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.avatar-frame-mask:hover .hero-avatar-canvas {
  transform: scale(1.06);
}
.hero-bottom-divider {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: calc(100% - 4rem);
  max-width: 1336px;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(125, 125, 125, 0.08) 50%, transparent 100%);
}
</style>