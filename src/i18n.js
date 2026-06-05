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
      viewProject: 'Live Preview',
      sourceCode: 'View GitHub',
      items: {
        p1: {
          title: 'Tembera u Rwanda',
          desc: 'A premium, immersive tourism discovery platform designed to promote Rwandan travel, culture, and destinations. Features sleek filtering systems, dynamic destination cards, and responsive imagery showcasing the Land of a Thousand Hills.',
          githubLink: 'https://github.com/kezatania67-art/tembera-u-rwanda',
          liveLink: 'https://tembera-u-rwanda.example.com',
          image: '/images/tembera-rwanda.jpg'
        },
        p2: {
          title: 'E-Estate Platform',
          desc: 'A modern real estate solution providing high-fidelity property matching matrices. Built with clean state management to track property details, architectural blueprints, filter configurations, and premium interactive modern layouts.',
          githubLink: 'https://github.com/kezatania67-art/e-estate',
          liveLink: 'https://e-estate.example.com',
          image: '/images/e-estate.jpg'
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
      viewProject: 'Aperçu en Direct',
      sourceCode: 'Voir GitHub',
      items: {
        p1: {
          title: 'Tembera u Rwanda',
          desc: 'Une plateforme de découverte touristique immersive haut de gamme conçue pour promouvoir les voyages, la culture et les destinations du Rwanda. Propose des systèmes de filtrage élégants, des fiches de destination dynamiques et une imagerie réactive mettant en valeur le Pays des Mille Collines.',
          githubLink: 'https://github.com/kezatania67-art/tembera-u-rwanda',
          liveLink: 'https://tembera-u-rwanda.example.com',
          image: '/images/tembera-rwanda.jpg'
        },
        p2: {
          title: 'Plateforme E-Estate',
          desc: 'Une solution moderne d\'immobilier offrant des matrices de correspondance de propriétés haute fidélité. Conçue avec une gestion d\'état propre pour suivre les détails des biens, les plans architecturaux, les configurations de filtres et des mises en page modernes interactives.',
          githubLink: 'https://github.com/kezatania67-art/e-estate',
          liveLink: 'https://e-estate.example.com',
          image: '/images/e-estate.jpg'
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