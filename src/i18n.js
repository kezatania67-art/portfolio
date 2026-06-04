import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    navigation: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact'
    },
    hero: {
      role: 'Frontend Engineer & UI Architect',
      sub: 'Specialized in building high-fidelity user interfaces, custom design systems, and responsive web applications. I bridge the gap between complex code logic and clean, pixel-perfect user experiences using Vue.js and modern frontend architectures.',
      action: 'Explore More'
    },
    about: {
      tagline: '01. BACKGROUND',
      heading: 'Behind the Code',
      lead: 'An aspiring software engineer shaping foundational logic into interactive web realities.',
      p1: 'My journey into software engineering started with a curiosity for how complex systems operate behind clean interfaces. As a growing developer, I focus on mastering core frontend lifecycles, structured component mental models, and responsive layout styling matrices.',
      p2: 'I treat being a beginner as my competitive advantage—bringing intense curiosity, rapid adaptability, and an uncompromised commitment to writing clean, maintainable code structures. I am actively building my proficiency with modern engineering tools through practical portfolio projects.',
      focusTitle: 'Core Focus',
      focusDesc: 'Vue.js Ecosystem, JavaScript (ES6+), & Semantic HTML/CSS Layouts.',
      methodTitle: 'Methodology',
      methodDesc: 'Component-driven architectures, responsive systems, and modular clean code.'
    },
    skills: {
      tagline: '02. COMPETENCIES',
      heading: 'Technical Capabilities'
    },
    projects: {
      tagline: '03. PORTFOLIO',
      heading: 'Featured Works',
      viewProject: 'View Live Site',
      sourceCode: 'Source Code',
      items: {
        p1: {
          title: 'Project Alpha Dashboard',
          desc: 'A responsive application tracking modern web performance monitoring systems using reactive graph layers and lightweight client execution routines.'
        },
        p2: {
          title: 'Creative UI Matrix',
          desc: 'A component design token collection structured around accessible modular micro-interactions built entirely from customizable styling variables.'
        }
      }
    },
    contact: {
      title: 'Contact Me',
      subtitle: 'Interested in working together? Let’s build something amazing.',
      connectHeading: 'Connect with me',
      sendBtn: 'Send Message 🚀',
      copiedAlert: 'Email copied ✔',
      successAlert: 'Message sent successfully 🚀',
      placeholders: {
        name: 'Your Name',
        email: 'Your Email',
        message: 'Your Message'
      }
    }
  },
  fr: {
    navigation: {
      home: 'Accueil',
      about: 'À Propos',
      skills: 'Compétences',
      projects: 'Projets',
      contact: 'Contact'
    },
    hero: {
      role: 'Ingénieur Frontend & Architecte UI',
      sub: 'Spécialisée dans la création d\'interfaces utilisateur haute fidélité, de systèmes de conception personnalisés et d\'applications web réactives. Je fais le pont entre la logique de code complexe et des expériences utilisateur épurées et pixel-perfect grâce à Vue.js et aux architectures frontend modernes.',
      action: 'Explorer Plus'
    },
    about: {
      tagline: '01. CONTEXTE',
      heading: 'Derrière le Code',
      lead: 'Une ingénieure logicielle en devenir façonnant une logique fondamentale en réalités web interactives.',
      p1: 'Mon parcours dans l\'ingénierie logicielle a commencé par une curiosité pour la façon dont les systèmes complexes fonctionnent derrière des interfaces épurées. En tant que développeuse en pleine croissance, je me concentre sur la maîtrise des cycles de vie frontend essentiels, des modèles mentaux de composants structurés et des matrices de style de mise en page réactives.',
      p2: 'Je considère le fait d\'être débutante comme mon avantage concurrentiel, apportant une curiosité intense, une adaptabilité rapide et un engagement sans compromis à écrire des structures de code propres et maintenables. Je développe activement mes compétences avec les outils d\'ingénierie modernes à travers des projets de portfolio pratiques.',
      focusTitle: 'Objectif Central',
      focusDesc: 'Écosystème Vue.js, JavaScript (ES6+), et mises en page sémantiques HTML/CSS.',
      methodTitle: 'Méthodologie',
      methodDesc: 'Architectures axées sur les composants, systèmes réactifs et code propre modulaire.'
    },
    skills: {
      tagline: '02. COMPÉTENCES',
      heading: 'Capacités Techniques'
    },
    projects: {
      tagline: '03. PORTFOLIO',
      heading: 'Projets Récents',
      viewProject: 'Voir le Site',
      sourceCode: 'Code Source',
      items: {
        p1: {
          title: 'Tableau de Bord Projet Alpha',
          desc: 'Une application réactive qui suit les systèmes modernes de surveillance des performances web à l\'aide de graphiques réactifs et de routines d\'exécution légères.'
        },
        p2: {
          title: 'Matrice UI Créative',
          desc: 'Une collection de jetons de conception de composants articulée autour de micro-interactions modulaires accessibles et construite de variables personnalisables.'
        }
      }
    },
    contact: {
      title: 'Contactez-moi',
      subtitle: 'Intéressé à travailler ensemble ? Construisons quelque chose d\'incroyable.',
      connectHeading: 'Rejoignez-moi',
      sendBtn: 'Envoyer le Message 🚀',
      copiedAlert: 'E-mail copié ✔',
      successAlert: 'Message envoyé avec succès 🚀',
      placeholders: {
        name: 'Votre Nom',
        email: 'Votre Adresse E-mail',
        message: 'Votre Message'
      }
    }
  }
}

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages
})

export default i18n