"use client";

import { useEffect, useState } from "react";

type Language = "en" | "es";

const links = {
  github: "https://github.com/genarodelgado10",
  linkedin: "https://www.linkedin.com/in/genaro-delgado-reinoso-570b0a322/",
  email: "mailto:genadelgado23@gmail.com",
  backend: "https://github.com/genarodelgado10/proyecto-asur-backend-s3",
  frontend: "https://github.com/genarodelgado10/proyecto-asur-frontend-s4",
};

const copy = {
  en: {
    nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", contact: "Contact" },
    menu: "Open navigation",
    closeMenu: "Close navigation",
    eyebrow: "Montevideo, Uruguay",
    heroTitle: "AI, data and",
    heroAccent: "backend development.",
    heroBody:
      "Information Technology student at UTEC, currently working full-time at Tata Consultancy Services. I have practical experience with Python, machine learning, data preparation and backend development.",
    availability: "Currently at Tata Consultancy Services",
    primaryCta: "View projects",
    emailCta: "Copy email",
    emailCopied: "Email copied",
    cvCta: "Download CV",
    currentLabel: "CURRENT",
    currentCompany: "Tata Consultancy Services",
    currentMode: "Full-time · Since August 2026",
    currentDetail: "Continuing my professional development in a structured technology environment.",
    currentFacts: [["Education", "UTEC"], ["English", "C1 · ECCE"], ["Location", "Montevideo"]],
    aboutKicker: "01 / Profile",
    aboutTitle: "About me",
    aboutBody:
      "I am an Information Technology student at UTEC with five semesters completed. My experience combines AI and data training at TCS with academic work in backend development, web applications and infrastructure. I am especially interested in Python, machine learning and well-structured backend systems.",
    profileFacts: [
      ["Professional", "TCS · Full-time"],
      ["Education", "UTEC · 5 semesters completed"],
      ["Technical focus", "Python · ML · Backend"],
    ],
    experienceKicker: "02 / Experience",
    experienceTitle: "Professional experience",
    experienceCompany: "Tata Consultancy Services (TCS)",
    currentStageTitle: "Full-time at Tata Consultancy Services",
    currentStageMeta: "August 10, 2026 — Present",
    currentStageBody: "Currently working full-time at TCS and continuing my professional development within the company.",
    traineeStageTitle: "AI Trainee",
    experienceMeta: "2026 · 4 months · Part-time · Completed",
    experienceProgram: "First Employment Program in Artificial Intelligence",
    experiencePoints: [
      "Completed hands-on training and case studies spanning Python, data science, machine learning, deep learning, generative AI and large language models.",
      "Used Pandas, NumPy and scikit-learn for cleaning, transformation, exploratory analysis, preprocessing and baseline model evaluation.",
      "Covered introductory TensorFlow and PyTorch workflows, model selection and experiment documentation in a structured IT environment.",
    ],
    projectsKicker: "03 / Selected work",
    projectsTitle: "Selected projects",
    projectsIntro:
      "Both projects were developed in academic teams. My contributions are described alongside the overall systems.",
    asurTag: "Full-stack · Academic team project",
    asurTitle: "ASUR management platform",
    asurBody:
      "A web system created for the Asociación de Sordos del Uruguay to support users, profiles, activities, spaces, reservations, payments and administrative operations.",
    asurContribution:
      "My documented work included layered REST APIs and DTOs, relational data modelling and validation, Spring Security with JWT and Google OAuth 2.0, API documentation and frontend-to-backend integration.",
    asurHighlights: ["22-table relational model", "Role-based access", "Audit and XLSX reports", "Dockerized local environment"],
    codeBackend: "Backend repository",
    codeFrontend: "Frontend repository",
    architecture: "SYSTEM ARCHITECTURE",
    architectureItems: ["React + TypeScript", "REST / Spring Boot", "PostgreSQL", "Security + audit"],
    infraTag: "Infrastructure & security · Academic team project",
    infraTitle: "Enterprise network environment",
    infraBody:
      "A simulated multi-site environment designed to demonstrate availability, segmentation, centralized administration and secure connectivity.",
    infraContribution:
      "The team implemented redundant Active Directory controllers, domain clients, a Proxmox virtualized environment and a GNS3 topology, then completed ACLs, pfSense, VPNs and GPOs for the final delivery.",
    infraHighlights: ["Redundant services", "Multi-site topology", "Network segmentation", "Monitoring-ready design"],
    diagramCaption: "Network topology from the 2025 final infrastructure project.",
    openDiagram: "Open the network diagram at full size",
    skillsKicker: "04 / Capabilities",
    skillsTitle: "Skills and technologies",
    primaryLabel: "Main tools",
    additionalLabel: "Experience with",
    skillGroups: [
      { title: "AI & Data", desc: "Data preparation, analysis and introductory model workflows.", primary: ["Python", "Pandas", "NumPy", "scikit-learn", "Machine Learning"], additional: ["TensorFlow", "PyTorch", "Generative AI", "LLMs", "ETL"] },
      { title: "Backend", desc: "REST APIs, relational data and application security.", primary: ["Java", "Spring Boot", "REST APIs", "PostgreSQL"], additional: ["JPA / Hibernate", "Spring Security", "JWT", "OAuth 2.0"] },
      { title: "Frontend & Delivery", desc: "Frontend integration, documentation and collaborative workflows.", primary: ["Git", "GitHub", "GitLab", "Swagger / OpenAPI"], additional: ["React", "Next.js", "TypeScript", "Maven", "Docker"] },
    ],
    educationKicker: "05 / Education",
    educationTitle: "Education and languages",
    degree: "Bachelor in Information Technology",
    university: "Technological University of Uruguay (UTEC)",
    degreeMeta: "In progress · Five semesters completed · Beginning sixth semester in 2026",
    courseworkLabel: "Relevant coursework",
    coursework: "Linear Algebra, Probability and Statistics, Calculus I, Discrete Mathematics, Databases and Software Development.",
    languageTitle: "English · C1",
    languageBody: "ECCE certification from the University of Michigan, with advanced written and spoken proficiency.",
    contactKicker: "06 / Contact",
    contactTitle: "Contact",
    contactBody: "You can reach me by email or connect with me on LinkedIn and GitHub.",
    contactEmail: "Copy email",
    contactLinkedin: "Connect on LinkedIn",
    contactGithub: "View GitHub",
    footer: "© 2026 Genaro Delgado",
  },
  es: {
    nav: { about: "Perfil", experience: "Experiencia", projects: "Proyectos", skills: "Capacidades", contact: "Contacto" },
    menu: "Abrir navegación",
    closeMenu: "Cerrar navegación",
    eyebrow: "Montevideo, Uruguay",
    heroTitle: "Inteligencia artificial, datos y",
    heroAccent: "desarrollo backend.",
    heroBody:
      "Estudiante de Tecnologías de la Información en UTEC, actualmente trabajando full-time en Tata Consultancy Services. Tengo experiencia práctica con Python, machine learning, preparación de datos y desarrollo backend.",
    availability: "Actualmente en Tata Consultancy Services",
    primaryCta: "Ver proyectos",
    emailCta: "Copiar email",
    emailCopied: "Email copiado",
    cvCta: "Descargar CV",
    currentLabel: "ACTUALMENTE",
    currentCompany: "Tata Consultancy Services",
    currentMode: "Full-time · Desde agosto de 2026",
    currentDetail: "Continuando mi desarrollo profesional en un entorno tecnológico estructurado.",
    currentFacts: [["Formación", "UTEC"], ["Inglés", "C1 · ECCE"], ["Ubicación", "Montevideo"]],
    aboutKicker: "01 / Perfil",
    aboutTitle: "Sobre mí",
    aboutBody:
      "Soy estudiante de Tecnologías de la Información en UTEC y completé cinco semestres. Mi experiencia combina formación en IA y datos dentro de TCS con proyectos académicos de backend, aplicaciones web e infraestructura. Me interesa especialmente Python, machine learning y los sistemas backend bien estructurados.",
    profileFacts: [
      ["Experiencia", "TCS · Full-time"],
      ["Formación", "UTEC · 5 semestres completados"],
      ["Enfoque técnico", "Python · ML · Backend"],
    ],
    experienceKicker: "02 / Experiencia",
    experienceTitle: "Experiencia profesional",
    experienceCompany: "Tata Consultancy Services (TCS)",
    currentStageTitle: "Full-time en Tata Consultancy Services",
    currentStageMeta: "10 de agosto de 2026 — Presente",
    currentStageBody: "Actualmente trabajando full-time en TCS y continuando mi desarrollo profesional dentro de la empresa.",
    traineeStageTitle: "AI Trainee",
    experienceMeta: "2026 · 4 meses · Part-time · Completado",
    experienceProgram: "Programa de Primera Experiencia Laboral en Inteligencia Artificial",
    experiencePoints: [
      "Completé formación práctica y casos de estudio en Python, data science, machine learning, deep learning, IA generativa y modelos de lenguaje.",
      "Utilicé Pandas, NumPy y scikit-learn para limpieza, transformación, análisis exploratorio, preprocesamiento y evaluación de modelos base.",
      "Abordé flujos introductorios con TensorFlow y PyTorch, selección de modelos y documentación de experimentos en un entorno de TI estructurado.",
    ],
    projectsKicker: "03 / Trabajo seleccionado",
    projectsTitle: "Proyectos seleccionados",
    projectsIntro:
      "Ambos proyectos fueron desarrollados en equipos académicos. Mis aportes se describen junto con el sistema general.",
    asurTag: "Full-stack · Proyecto académico en equipo",
    asurTitle: "Plataforma de gestión para ASUR",
    asurBody:
      "Sistema web creado para la Asociación de Sordos del Uruguay, orientado a gestionar usuarios, perfiles, actividades, espacios, reservas, pagos y operaciones administrativas.",
    asurContribution:
      "Mi trabajo documentado incluyó APIs REST en capas y DTOs, modelado y validación relacional, Spring Security con JWT y Google OAuth 2.0, documentación de APIs e integración entre frontend y backend.",
    asurHighlights: ["Modelo relacional de 22 tablas", "Acceso basado en roles", "Auditoría y reportes XLSX", "Entorno local con Docker"],
    codeBackend: "Repositorio backend",
    codeFrontend: "Repositorio frontend",
    architecture: "ARQUITECTURA DEL SISTEMA",
    architectureItems: ["React + TypeScript", "REST / Spring Boot", "PostgreSQL", "Seguridad + auditoría"],
    infraTag: "Infraestructura y seguridad · Proyecto académico en equipo",
    infraTitle: "Entorno de red empresarial",
    infraBody:
      "Entorno multi-sede simulado para demostrar disponibilidad, segmentación, administración centralizada y conectividad segura.",
    infraContribution:
      "El equipo implementó controladores Active Directory redundantes, clientes de dominio, un entorno virtualizado con Proxmox y una topología en GNS3; luego completó ACLs, pfSense, VPNs y GPOs para la entrega final.",
    infraHighlights: ["Servicios redundantes", "Topología multi-sede", "Segmentación de red", "Diseño preparado para monitoreo"],
    diagramCaption: "Topología de red del proyecto final de infraestructura de 2025.",
    openDiagram: "Abrir el diagrama de red en tamaño completo",
    skillsKicker: "04 / Capacidades",
    skillsTitle: "Habilidades y tecnologías",
    primaryLabel: "Herramientas principales",
    additionalLabel: "Experiencia con",
    skillGroups: [
      { title: "IA y Datos", desc: "Preparación, análisis de datos y flujos introductorios de modelos.", primary: ["Python", "Pandas", "NumPy", "scikit-learn", "Machine Learning"], additional: ["TensorFlow", "PyTorch", "IA generativa", "LLMs", "ETL"] },
      { title: "Backend", desc: "APIs REST, datos relacionales y seguridad de aplicaciones.", primary: ["Java", "Spring Boot", "APIs REST", "PostgreSQL"], additional: ["JPA / Hibernate", "Spring Security", "JWT", "OAuth 2.0"] },
      { title: "Frontend y entrega", desc: "Integración frontend, documentación y flujos colaborativos.", primary: ["Git", "GitHub", "GitLab", "Swagger / OpenAPI"], additional: ["React", "Next.js", "TypeScript", "Maven", "Docker"] },
    ],
    educationKicker: "05 / Formación",
    educationTitle: "Formación e idiomas",
    degree: "Licenciatura en Tecnologías de la Información",
    university: "Universidad Tecnológica del Uruguay (UTEC)",
    degreeMeta: "En curso · Cinco semestres completados · Próximo a comenzar el sexto semestre en 2026",
    courseworkLabel: "Cursos relevantes",
    coursework: "Álgebra lineal, Probabilidad y Estadística, Cálculo I, Matemática Discreta, Bases de Datos y Desarrollo de Software.",
    languageTitle: "Inglés · C1",
    languageBody: "Certificación ECCE de University of Michigan, con dominio avanzado escrito y oral.",
    contactKicker: "06 / Contacto",
    contactTitle: "Contacto",
    contactBody: "Podés contactarme por email o conectar conmigo en LinkedIn y GitHub.",
    contactEmail: "Copiar email",
    contactLinkedin: "Conectar en LinkedIn",
    contactGithub: "Ver GitHub",
    footer: "© 2026 Genaro Delgado",
  },
} as const;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    setMenuOpen(false);
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText("genadelgado23@gmail.com");
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 2200);
  };

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Genaro Delgado, home">
          <span className="brand-mark">GD</span>
          <span className="brand-copy"><strong>Genaro Delgado</strong><small>AI / Software Developer</small></span>
        </a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="site-nav" aria-label={menuOpen ? t.closeMenu : t.menu} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <nav id="site-nav" className={menuOpen ? "nav is-open" : "nav"} aria-label="Primary navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>{t.nav.about}</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>{t.nav.experience}</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>{t.nav.projects}</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>{t.nav.skills}</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>{t.nav.contact}</a>
          <div className="language-switch" role="group" aria-label="Language">
            <button type="button" className={language === "en" ? "active" : ""} aria-pressed={language === "en"} onClick={() => changeLanguage("en")}>EN</button>
            <span>/</span>
            <button type="button" className={language === "es" ? "active" : ""} aria-pressed={language === "es"} onClick={() => changeLanguage("es")}>ES</button>
          </div>
        </nav>
      </header>

      <main id="main">
        <section id="top" className="hero section-shell">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" />{t.availability}</p>
            <p className="location">{t.eyebrow}</p>
            <h1>{t.heroTitle} <br /><span>{t.heroAccent}</span></h1>
            <p className="hero-body">{t.heroBody}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">{t.primaryCta}<span aria-hidden="true">↓</span></a>
              <button className="button secondary" type="button" onClick={copyEmail}>{emailCopied ? t.emailCopied : t.emailCta}<span aria-hidden="true">{emailCopied ? "✓" : "↗"}</span></button>
              <a className="text-link" href="/Genaro-Delgado-CV.pdf" download>{t.cvCta}<span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <aside className="current-card" aria-label={t.currentLabel}>
            <div className="current-card-head"><span>{t.currentLabel}</span><span className="current-indicator" /></div>
            <div className="current-company"><span className="company-monogram">TCS</span><div><strong>{t.currentCompany}</strong><p>{t.currentMode}</p></div></div>
            <p className="current-detail">{t.currentDetail}</p>
            <div className="current-facts">{t.currentFacts.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
            <div className="current-pattern" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          </aside>
        </section>

        <section id="about" className="section section-shell two-column">
          <div><p className="section-kicker">{t.aboutKicker}</p><h2>{t.aboutTitle}</h2></div>
          <div className="section-content"><p className="lead">{t.aboutBody}</p>
            <dl className="profile-facts">{t.profileFacts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
        </section>

        <section id="experience" className="section section-shell">
          <div className="section-heading"><p className="section-kicker">{t.experienceKicker}</p><h2>{t.experienceTitle}</h2></div>
          <article className="experience-card">
            <div className="experience-company"><span>TCS</span><div><p>2026 — PRESENT</p><h3>{t.experienceCompany}</h3></div></div>
            <div className="experience-stages">
              <section className="experience-stage current-stage"><div className="stage-marker"><span /></div><div><p className="stage-meta">{t.currentStageMeta}</p><h4>{t.currentStageTitle}</h4><p>{t.currentStageBody}</p></div></section>
              <section className="experience-stage"><div className="stage-marker"><span /></div><div><p className="stage-meta">{t.experienceMeta}</p><h4>{t.traineeStageTitle}</h4><p className="program">{t.experienceProgram}</p><ul>{t.experiencePoints.map((point) => <li key={point}>{point}</li>)}</ul></div></section>
            </div>
          </article>
        </section>

        <section id="projects" className="section section-shell projects-section">
          <div className="section-heading wide"><div><p className="section-kicker">{t.projectsKicker}</p><h2>{t.projectsTitle}</h2></div><p>{t.projectsIntro}</p></div>
          <article className="project project-featured">
            <div className="project-copy"><p className="project-tag">{t.asurTag}</p><h3>{t.asurTitle}</h3><p className="project-summary">{t.asurBody}</p><p>{t.asurContribution}</p>
              <ul className="project-highlights">{t.asurHighlights.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="project-links"><a href={links.backend} target="_blank" rel="noreferrer">{t.codeBackend}<Arrow /></a><a href={links.frontend} target="_blank" rel="noreferrer">{t.codeFrontend}<Arrow /></a></div>
            </div>
            <div className="architecture-card" aria-label={t.architecture}>
              <div className="architecture-top"><span>{t.architecture}</span></div>
              <div className="architecture-flow">{t.architectureItems.map((item, index) => <div key={item} className="architecture-node"><span>0{index + 1}</span><strong>{item}</strong></div>)}</div>
              <div className="architecture-footer"><span>users</span><i /><span>services</span><i /><span>data</span></div>
            </div>
          </article>
          <article className="project project-infra">
            <figure className="topology-figure">
              {/* Served directly because the deployment adapter's image transformer is optional. */}
              <a className="topology-link" href="/network-topology.png" target="_blank" rel="noreferrer" aria-label={t.openDiagram}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/network-topology.png" width="1519" height="1077" alt="Multi-site enterprise network topology built in GNS3" loading="lazy" decoding="async" />
                <span>{t.openDiagram}<Arrow /></span>
              </a>
              <figcaption>{t.diagramCaption}</figcaption>
            </figure>
            <div className="project-copy"><p className="project-tag">{t.infraTag}</p><h3>{t.infraTitle}</h3><p className="project-summary">{t.infraBody}</p><p>{t.infraContribution}</p><ul className="project-highlights">{t.infraHighlights.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </article>
        </section>

        <section id="skills" className="section section-shell skills-section">
          <div className="section-heading"><p className="section-kicker">{t.skillsKicker}</p><h2>{t.skillsTitle}</h2></div>
          <div className="skill-grid">{t.skillGroups.map((group, index) => <article key={group.title} className="skill-card"><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><p>{group.desc}</p><div className="skill-set"><span>{t.primaryLabel}</span><div className="skill-list primary-skills">{group.primary.map((item) => <strong key={item}>{item}</strong>)}</div></div><div className="skill-set"><span>{t.additionalLabel}</span><div className="skill-list">{group.additional.map((item) => <span key={item}>{item}</span>)}</div></div></article>)}</div>
        </section>

        <section id="education" className="section section-shell education-section">
          <div className="section-heading"><p className="section-kicker">{t.educationKicker}</p><h2>{t.educationTitle}</h2></div>
          <div className="education-grid"><article><span className="education-symbol">U</span><div><p className="meta-label">UTEC</p><h3>{t.degree}</h3><p className="institution">{t.university}</p><p>{t.degreeMeta}</p><p className="coursework"><strong>{t.courseworkLabel}</strong>{t.coursework}</p></div></article><article><span className="education-symbol">C1</span><div><p className="meta-label">ECCE</p><h3>{t.languageTitle}</h3><p>{t.languageBody}</p></div></article></div>
        </section>

        <section id="contact" className="contact-section section-shell">
          <p className="section-kicker">{t.contactKicker}</p><h2>{t.contactTitle}</h2><p>{t.contactBody}</p>
          <div className="contact-actions"><button className="button primary light" type="button" onClick={copyEmail}>{emailCopied ? t.emailCopied : t.contactEmail}<span aria-hidden="true">{emailCopied ? "✓" : "↗"}</span></button><a className="button outline" href={links.linkedin} target="_blank" rel="noreferrer">{t.contactLinkedin}<Arrow /></a><a className="button outline" href={links.github} target="_blank" rel="noreferrer">{t.contactGithub}<Arrow /></a></div>
          <a className="email-display" href={links.email}>genadelgado23@gmail.com</a>
        </section>
      </main>

      <footer className="site-footer section-shell"><div><span className="brand-mark small">GD</span><p>{t.footer}</p></div><div className="footer-links"><a href={links.github} target="_blank" rel="noreferrer">GitHub<Arrow /></a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn<Arrow /></a><a href="/Genaro-Delgado-CV.pdf" download>CV<span aria-hidden="true">↓</span></a></div></footer>
    </>
  );
}
