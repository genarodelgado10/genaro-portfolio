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
    eyebrow: "Based in Montevideo, Uruguay",
    heroTitle: "I build software where",
    heroAccent: "data meets real needs.",
    heroBody:
      "Information Technology student and AI trainee with practical foundations in Python, machine learning and backend development. I turn structured learning into working systems, documented decisions and reliable code.",
    availability: "Open to junior opportunities",
    primaryCta: "Explore my work",
    emailCta: "Email me",
    cvCta: "Download CV",
    signalLabel: "CURRENT DIRECTION",
    signalTitle: "AI development",
    signalBody: "Building depth in applied ML, Python and production-minded software engineering.",
    profileRows: [
      ["focus", "AI + backend"],
      ["education", "UTEC · 5 semesters"],
      ["english", "C1 · ECCE"],
      ["status", "learning / building"],
    ],
    aboutKicker: "01 / Profile",
    aboutTitle: "A serious foundation, with room to grow.",
    aboutBody:
      "My profile combines an AI-focused learning path with the discipline of backend engineering. At UTEC and TCS, I have worked with data preparation, baseline model workflows, REST APIs, relational systems and team-based delivery. I care about understanding the problem, keeping the implementation clear and communicating technical decisions well.",
    principles: [
      ["Practical", "Working systems over vague claims."],
      ["Structured", "Clear layers, documentation and traceable decisions."],
      ["Curious", "A learning mindset grounded in fundamentals."],
    ],
    experienceKicker: "02 / Experience",
    experienceTitle: "Professional exposure to applied AI.",
    experienceRole: "AI Trainee",
    experienceCompany: "Tata Consultancy Services (TCS)",
    experienceMeta: "2026 · 4 months · Part-time · Completed",
    experienceProgram: "First Employment Program in Artificial Intelligence",
    experiencePoints: [
      "Completed hands-on training and case studies spanning Python, data science, machine learning, deep learning, generative AI and large language models.",
      "Used Pandas, NumPy and scikit-learn for cleaning, transformation, exploratory analysis, preprocessing and baseline model evaluation.",
      "Covered introductory TensorFlow and PyTorch workflows, model selection and experiment documentation in a structured IT environment.",
    ],
    projectsKicker: "03 / Selected work",
    projectsTitle: "Academic projects built around real constraints.",
    projectsIntro:
      "The work below was delivered collaboratively. The descriptions distinguish the systems built from my documented participation.",
    asurTag: "Full-stack · Academic team project",
    asurTitle: "ASUR management platform",
    asurBody:
      "A web system created for the Asociación de Sordos del Uruguay to support users, profiles, activities, spaces, reservations, payments and administrative operations.",
    asurContribution:
      "My documented work included layered REST APIs and DTOs, relational data modelling and validation, Spring Security with JWT and Google OAuth 2.0, API documentation and frontend-to-backend integration.",
    asurHighlights: ["22-table relational model", "Role-based access", "Audit and XLSX reports", "Dockerized local environment"],
    codeBackend: "Backend repository",
    codeFrontend: "Frontend repository",
    architecture: "SYSTEM SHAPE",
    architectureItems: ["React + TypeScript", "REST / Spring Boot", "PostgreSQL", "Security + audit"],
    infraTag: "Infrastructure & security · Academic team project",
    infraTitle: "Enterprise network environment",
    infraBody:
      "A simulated multi-site environment designed to demonstrate availability, segmentation, centralized administration and secure connectivity.",
    infraContribution:
      "The team implemented redundant Active Directory controllers, domain clients, a Proxmox virtualized environment and a GNS3 topology, then completed ACLs, pfSense, VPNs and GPOs for the final delivery.",
    infraHighlights: ["Redundant services", "Multi-site topology", "Network segmentation", "Monitoring-ready design"],
    diagramCaption: "Network topology from the 2025 final infrastructure project.",
    skillsKicker: "04 / Capabilities",
    skillsTitle: "Tools grouped by the problems they help solve.",
    skillGroups: [
      { title: "AI & data", desc: "Preparing data, building baselines and understanding model behaviour.", items: ["Python", "Pandas", "NumPy", "scikit-learn", "TensorFlow", "PyTorch", "ML", "Generative AI", "LLMs"] },
      { title: "Backend systems", desc: "Designing secure APIs and maintainable relational applications.", items: ["Java", "Spring Boot", "REST APIs", "Spring Security", "JPA / Hibernate", "PostgreSQL", "JWT", "OAuth 2.0"] },
      { title: "Delivery & interface", desc: "Connecting product surfaces and keeping work understandable.", items: ["React", "Next.js", "TypeScript", "Git", "GitHub", "GitLab", "Maven", "Swagger / OpenAPI"] },
    ],
    educationKicker: "05 / Education",
    educationTitle: "Education and communication.",
    degree: "Bachelor in Information Technology",
    university: "Technological University of Uruguay (UTEC)",
    degreeMeta: "In progress · Five semesters completed · Sixth semester starts in 2026",
    courseworkLabel: "Relevant coursework",
    coursework: "Linear Algebra, Probability and Statistics, Calculus I, Discrete Mathematics, Databases and Software Development.",
    languageTitle: "English · C1",
    languageBody: "ECCE certification from the University of Michigan, with advanced written and spoken proficiency.",
    contactKicker: "06 / Contact",
    contactTitle: "Let’s build something useful.",
    contactBody:
      "I am looking for junior opportunities in AI development, machine learning, Python and backend engineering where I can contribute, learn quickly and grow with an experienced team.",
    contactEmail: "Start a conversation",
    contactLinkedin: "Connect on LinkedIn",
    footer: "Designed and built with care in Montevideo.",
    sourceNote: "Content based on verified CV and project documentation.",
  },
  es: {
    nav: { about: "Perfil", experience: "Experiencia", projects: "Proyectos", skills: "Capacidades", contact: "Contacto" },
    menu: "Abrir navegación",
    closeMenu: "Cerrar navegación",
    eyebrow: "Montevideo, Uruguay",
    heroTitle: "Construyo software donde",
    heroAccent: "los datos resuelven necesidades reales.",
    heroBody:
      "Estudiante de Tecnologías de la Información y trainee en IA, con bases prácticas en Python, machine learning y desarrollo backend. Convierto el aprendizaje estructurado en sistemas funcionales, decisiones documentadas y código confiable.",
    availability: "Disponible para oportunidades junior",
    primaryCta: "Ver mi trabajo",
    emailCta: "Escribime",
    cvCta: "Descargar CV",
    signalLabel: "DIRECCIÓN ACTUAL",
    signalTitle: "Desarrollo con IA",
    signalBody: "Profundizando en ML aplicado, Python e ingeniería de software con mentalidad de producción.",
    profileRows: [
      ["enfoque", "IA + backend"],
      ["formación", "UTEC · 5 semestres"],
      ["inglés", "C1 · ECCE"],
      ["estado", "aprendiendo / creando"],
    ],
    aboutKicker: "01 / Perfil",
    aboutTitle: "Una base seria, con espacio para crecer.",
    aboutBody:
      "Mi perfil combina una formación orientada a inteligencia artificial con la disciplina del desarrollo backend. En UTEC y TCS trabajé con preparación de datos, flujos de modelos base, APIs REST, sistemas relacionales y entregas en equipo. Me interesa entender el problema, mantener clara la implementación y comunicar bien las decisiones técnicas.",
    principles: [
      ["Práctico", "Sistemas que funcionan antes que afirmaciones vagas."],
      ["Estructurado", "Capas claras, documentación y decisiones trazables."],
      ["Curioso", "Aprendizaje continuo apoyado en fundamentos."],
    ],
    experienceKicker: "02 / Experiencia",
    experienceTitle: "Exposición profesional a IA aplicada.",
    experienceRole: "AI Trainee",
    experienceCompany: "Tata Consultancy Services (TCS)",
    experienceMeta: "2026 · 4 meses · Part-time · Completado",
    experienceProgram: "Programa de Primera Experiencia Laboral en Inteligencia Artificial",
    experiencePoints: [
      "Completé formación práctica y casos de estudio en Python, data science, machine learning, deep learning, IA generativa y modelos de lenguaje.",
      "Utilicé Pandas, NumPy y scikit-learn para limpieza, transformación, análisis exploratorio, preprocesamiento y evaluación de modelos base.",
      "Abordé flujos introductorios con TensorFlow y PyTorch, selección de modelos y documentación de experimentos en un entorno de TI estructurado.",
    ],
    projectsKicker: "03 / Trabajo seleccionado",
    projectsTitle: "Proyectos académicos construidos con restricciones reales.",
    projectsIntro:
      "Los siguientes trabajos fueron entregas colaborativas. Las descripciones distinguen el sistema construido de mi participación documentada.",
    asurTag: "Full-stack · Proyecto académico en equipo",
    asurTitle: "Plataforma de gestión para ASUR",
    asurBody:
      "Sistema web creado para la Asociación de Sordos del Uruguay, orientado a gestionar usuarios, perfiles, actividades, espacios, reservas, pagos y operaciones administrativas.",
    asurContribution:
      "Mi trabajo documentado incluyó APIs REST en capas y DTOs, modelado y validación relacional, Spring Security con JWT y Google OAuth 2.0, documentación de APIs e integración entre frontend y backend.",
    asurHighlights: ["Modelo relacional de 22 tablas", "Acceso basado en roles", "Auditoría y reportes XLSX", "Entorno local con Docker"],
    codeBackend: "Repositorio backend",
    codeFrontend: "Repositorio frontend",
    architecture: "FORMA DEL SISTEMA",
    architectureItems: ["React + TypeScript", "REST / Spring Boot", "PostgreSQL", "Seguridad + auditoría"],
    infraTag: "Infraestructura y seguridad · Proyecto académico en equipo",
    infraTitle: "Entorno de red empresarial",
    infraBody:
      "Entorno multi-sede simulado para demostrar disponibilidad, segmentación, administración centralizada y conectividad segura.",
    infraContribution:
      "El equipo implementó controladores Active Directory redundantes, clientes de dominio, un entorno virtualizado con Proxmox y una topología en GNS3; luego completó ACLs, pfSense, VPNs y GPOs para la entrega final.",
    infraHighlights: ["Servicios redundantes", "Topología multi-sede", "Segmentación de red", "Diseño preparado para monitoreo"],
    diagramCaption: "Topología de red del proyecto final de infraestructura de 2025.",
    skillsKicker: "04 / Capacidades",
    skillsTitle: "Herramientas agrupadas por los problemas que ayudan a resolver.",
    skillGroups: [
      { title: "IA y datos", desc: "Preparar datos, construir líneas base y comprender el comportamiento de modelos.", items: ["Python", "Pandas", "NumPy", "scikit-learn", "TensorFlow", "PyTorch", "ML", "IA generativa", "LLMs"] },
      { title: "Sistemas backend", desc: "Diseñar APIs seguras y aplicaciones relacionales mantenibles.", items: ["Java", "Spring Boot", "APIs REST", "Spring Security", "JPA / Hibernate", "PostgreSQL", "JWT", "OAuth 2.0"] },
      { title: "Entrega e interfaz", desc: "Conectar superficies de producto y mantener el trabajo comprensible.", items: ["React", "Next.js", "TypeScript", "Git", "GitHub", "GitLab", "Maven", "Swagger / OpenAPI"] },
    ],
    educationKicker: "05 / Formación",
    educationTitle: "Formación y comunicación.",
    degree: "Licenciatura en Tecnologías de la Información",
    university: "Universidad Tecnológica del Uruguay (UTEC)",
    degreeMeta: "En curso · Cinco semestres completados · Sexto semestre comienza en 2026",
    courseworkLabel: "Cursos relevantes",
    coursework: "Álgebra lineal, Probabilidad y Estadística, Cálculo I, Matemática Discreta, Bases de Datos y Desarrollo de Software.",
    languageTitle: "Inglés · C1",
    languageBody: "Certificación ECCE de University of Michigan, con dominio avanzado escrito y oral.",
    contactKicker: "06 / Contacto",
    contactTitle: "Construyamos algo útil.",
    contactBody:
      "Busco oportunidades junior en desarrollo con IA, machine learning, Python y backend donde pueda aportar, aprender rápido y crecer junto a un equipo con experiencia.",
    contactEmail: "Iniciar una conversación",
    contactLinkedin: "Conectar en LinkedIn",
    footer: "Diseñado y construido con cuidado en Montevideo.",
    sourceNote: "Contenido basado en el CV y la documentación de proyectos verificados.",
  },
} as const;

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (next: Language) => {
    setLanguage(next);
    setMenuOpen(false);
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
              <a className="button secondary" href={links.email}>{t.emailCta}<Arrow /></a>
              <a className="text-link" href="/Genaro-Delgado-CV.pdf" download>{t.cvCta}<span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <aside className="profile-panel" aria-label="Professional profile snapshot">
            <div className="panel-bar"><span /><span /><span /><em>profile.json</em></div>
            <div className="profile-code">
              <p><span className="line-no">01</span><span className="code-muted">&#123;</span></p>
              {t.profileRows.map(([key, value], index) => (
                <p key={key}><span className="line-no">0{index + 2}</span><span className="code-key">&quot;{key}&quot;</span><span className="code-muted">: </span><span className="code-value">&quot;{value}&quot;</span><span className="code-muted">,</span></p>
              ))}
              <p><span className="line-no">06</span><span className="code-muted">&#125;</span></p>
            </div>
            <div className="signal-card"><span>{t.signalLabel}</span><strong>{t.signalTitle}</strong><p>{t.signalBody}</p></div>
          </aside>
        </section>

        <section id="about" className="section section-shell two-column">
          <div><p className="section-kicker">{t.aboutKicker}</p><h2>{t.aboutTitle}</h2></div>
          <div className="section-content"><p className="lead">{t.aboutBody}</p>
            <div className="principles">{t.principles.map(([title, body], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>
          </div>
        </section>

        <section id="experience" className="section section-shell">
          <div className="section-heading"><p className="section-kicker">{t.experienceKicker}</p><h2>{t.experienceTitle}</h2></div>
          <article className="experience-card">
            <div className="experience-marker"><span>TCS</span></div>
            <div className="experience-main"><div className="experience-title"><div><p>{t.experienceRole}</p><h3>{t.experienceCompany}</h3></div><span>{t.experienceMeta}</span></div><p className="program">{t.experienceProgram}</p>
              <ul>{t.experiencePoints.map((point) => <li key={point}>{point}</li>)}</ul>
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
              <div className="architecture-top"><span>{t.architecture}</span><span className="live-dot">VERIFIED</span></div>
              <div className="architecture-flow">{t.architectureItems.map((item, index) => <div key={item} className="architecture-node"><span>0{index + 1}</span><strong>{item}</strong></div>)}</div>
              <div className="architecture-footer"><span>users</span><i /><span>services</span><i /><span>data</span></div>
            </div>
          </article>
          <article className="project project-infra">
            <figure className="topology-figure">
              {/* Served directly because the deployment adapter's image transformer is optional. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/network-topology.png" width="1519" height="1077" alt="Multi-site enterprise network topology built in GNS3" loading="lazy" decoding="async" />
              <figcaption>{t.diagramCaption}</figcaption>
            </figure>
            <div className="project-copy"><p className="project-tag">{t.infraTag}</p><h3>{t.infraTitle}</h3><p className="project-summary">{t.infraBody}</p><p>{t.infraContribution}</p><ul className="project-highlights">{t.infraHighlights.map((item) => <li key={item}>{item}</li>)}</ul></div>
          </article>
        </section>

        <section id="skills" className="section section-shell skills-section">
          <div className="section-heading"><p className="section-kicker">{t.skillsKicker}</p><h2>{t.skillsTitle}</h2></div>
          <div className="skill-grid">{t.skillGroups.map((group, index) => <article key={group.title} className="skill-card"><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><p>{group.desc}</p><div className="skill-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
        </section>

        <section id="education" className="section section-shell education-section">
          <div className="section-heading"><p className="section-kicker">{t.educationKicker}</p><h2>{t.educationTitle}</h2></div>
          <div className="education-grid"><article><span className="education-symbol">U</span><div><p className="meta-label">UTEC</p><h3>{t.degree}</h3><p className="institution">{t.university}</p><p>{t.degreeMeta}</p><p className="coursework"><strong>{t.courseworkLabel}</strong>{t.coursework}</p></div></article><article><span className="education-symbol">C1</span><div><p className="meta-label">ECCE</p><h3>{t.languageTitle}</h3><p>{t.languageBody}</p></div></article></div>
        </section>

        <section id="contact" className="contact-section section-shell">
          <p className="section-kicker">{t.contactKicker}</p><h2>{t.contactTitle}</h2><p>{t.contactBody}</p>
          <div className="contact-actions"><a className="button primary light" href={links.email}>{t.contactEmail}<Arrow /></a><a className="button outline" href={links.linkedin} target="_blank" rel="noreferrer">{t.contactLinkedin}<Arrow /></a></div>
          <a className="email-display" href={links.email}>genadelgado23@gmail.com</a>
        </section>
      </main>

      <footer className="site-footer section-shell"><div><span className="brand-mark small">GD</span><p>{t.footer}</p></div><div className="footer-links"><a href={links.github} target="_blank" rel="noreferrer">GitHub<Arrow /></a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn<Arrow /></a><a href="/Genaro-Delgado-CV.pdf" download>CV<span aria-hidden="true">↓</span></a></div><small>{t.sourceNote}</small></footer>
    </>
  );
}
