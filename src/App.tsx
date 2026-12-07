import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
  GitFork,
  Star,
  GitCommitHorizontal,
  Download,
  Sparkles,
  Terminal,
  Database,
  Server,
  Workflow,
} from "lucide-react";

const profile = {
  name: "Rakib Uddin",
  title: "Full-Stack Web Developer",
  email: "mdrakib88022@gmail.com",
  phone: "+8801788022033",
  phoneHref: "+8801788022033",
  github: "https://github.com/rakib08",
  linkedin: "https://www.linkedin.com/in/rakib-uddin-r8",
  location: "Dhaka, Bangladesh",
};

const projects = [
  {
    number: "01",
    name: "Step & Style",
    type: "Inventory Management System",
    description:
      "A full-stack inventory management system featuring role-based authentication, product and stock management, discounts, and a responsive admin dashboard.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "TypeORM"],
    href: "https://github.com/rakib08/step-and-style",
    accent: "blue",
    visual: "inventory",
  },
  {
    number: "02",
    name: "AutoExpense",
    type: "Expense Management PWA",
    description:
      "A mobile-first application for shared expense and income management, with role-based authentication, receipt uploads, financial dashboards, reports, and a bilingual interface.",
    stack: ["Next.js", "TypeScript", "Supabase", "PWA"],
    href: "https://github.com/brs2026/autoExpense",
    accent: "violet",
    visual: "finance",
  },
  {
    number: "03",
    name: "Soft Haven Linen",
    type: "E-commerce Platform",
    description:
      "A full-stack e-commerce platform for premium home linen products, featuring dynamic product management, interactive image galleries, product add-ons, shopping cart, and streamlined checkout with Bangladesh district and Thana selection. Includes a secure admin dashboard for managing products, inventory, images, and customer orders.",
    stack: ["Next.js 16", "React", "TypeScript", "Tailwind CSS 4", "Supabase"],
    href: "https://github.com/rakib08/soft-haven-linen",
    live: "https://softhavenlinen.store",
    accent: "cyan",
    visual: "ecommerce",
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "React.js", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    icon: Server,
    skills: [
      "Node.js",
      "NestJS",
      "REST API Development",
      "Client–Server Architecture",
    ],
  },
  {
    title: "Database & Cloud",
    icon: Database,
    skills: ["PostgreSQL", "Supabase", "Docker", "Vercel"],
  },
  {
    title: "Engineering Practices",
    icon: Workflow,
    skills: [
      "Git & GitHub",
      "Modular Architecture",
      "Agile Development",
      "Requirements Analysis",
    ],
  },
];

const navItems = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "GitHub",
  "Contact",
];

type GithubStats = {
  public_repos: number;
  followers: number;
  following: number;
  total_stars: number;
  forks: number;
  languages: string[];
};

function ProjectVisual({ type }: { type: string }) {
  if (type === "inventory") {
    return (
      <div className="project-visual inventory-visual">
        <div className="mock-sidebar">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="mock-main">
          <div className="mock-top">
            <b>Inventory overview</b>
            <span>•••</span>
          </div>
          <div className="mock-stats">
            <i />
            <i />
            <i />
          </div>
          <div className="mock-chart">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="mock-lines">
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    );
  }
  if (type === "finance") {
    return (
      <div className="project-visual finance-visual">
        <div className="finance-head">
          <span>Monthly overview</span>
          <b>৳ 48,250</b>
          <small>Available balance</small>
        </div>
        <div className="finance-bars">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="finance-bottom">
          <span />
          <span />
          <span />
        </div>
      </div>
    );
  }
  if (type === "corporate") {
    return (
      <div className="project-visual corporate-visual">
        <div className="corporate-nav">
          <b>
            MHT<span>.</span>
          </b>
          <i />
          <i />
          <i />
        </div>
        <div className="corporate-copy">
          <small>ENGINEERING & AUTOMATION</small>
          <b>
            Building a smarter
            <br />
            industrial future.
          </b>
          <i />
        </div>
        <div className="corporate-orb" />
      </div>
    );
  }
  return (
    <div className="project-visual ecommerce-visual">
      <div className="shop-top">
        <b>
          SOFT HAVEN <span>LINEN</span>
        </b>
        <i />
        <i />
        <i />
      </div>
      <div className="shop-hero">
        <small>COMFORT, REDEFINED</small>
        <b>
          Thoughtful comfort
          <br />
          for every home.
        </b>
        <span>EXPLORE COLLECTION</span>
      </div>
      <div className="shop-products">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const [stats, setStats] = useState<GithubStats>({
    public_repos: 17,
    followers: 0,
    following: 0,
    total_stars: 0,
    forks: 0,
    languages: [
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS",
      "PHP",
      "Java",
      "C++",
    ],
  });
  const [githubLoaded, setGithubLoaded] = useState(false);

  useEffect(() => {
    const ids = [
      "home",
      "about",
      "skills",
      "projects",
      "experience",
      "github",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function loadGithub() {
      try {
        const userResponse = await fetch(
          "https://api.github.com/users/rakib08",
        );
        if (!userResponse.ok) throw new Error("GitHub API unavailable");
        const user = await userResponse.json();
        const repoResponse = await fetch(
          "https://api.github.com/users/rakib08/repos?per_page=100&sort=updated",
        );
        const repos = repoResponse.ok ? await repoResponse.json() : [];
        const totalStars = Array.isArray(repos)
          ? repos.reduce(
              (sum: number, repo: { stargazers_count?: number }) =>
                sum + (repo.stargazers_count || 0),
              0,
            )
          : 0;
        const forks = Array.isArray(repos)
          ? repos.reduce(
              (sum: number, repo: { forks_count?: number }) =>
                sum + (repo.forks_count || 0),
              0,
            )
          : 0;
        const languages = Array.isArray(repos)
          ? ([
              ...new Set(
                repos
                  .map((repo: { language?: string | null }) => repo.language)
                  .filter(Boolean),
              ),
            ].slice(0, 7) as string[])
          : stats.languages;
        if (!cancelled) {
          setStats({
            public_repos: user.public_repos ?? 17,
            followers: user.followers ?? 0,
            following: user.following ?? 0,
            total_stars: totalStars,
            forks,
            languages: languages.length ? languages : stats.languages,
          });
          setGithubLoaded(true);
        }
      } catch {
        if (!cancelled) setGithubLoaded(false);
      }
    }
    loadGithub();
    return () => {
      cancelled = true;
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-mark">
            R<span>.</span>
          </span>
          <span>RAKIB UDDIN</span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={activeSection === item.toLowerCase() ? "active" : ""}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
          <a className="nav-resume" href="/Rakib-Uddin-Resume.pdf" download>
            Resume <Download size={14} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <motion.div
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="status-dot" /> OPEN TO SOFTWARE ENGINEERING
              OPPORTUNITIES
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              Building digital
              <br />
              <span className="gradient-text">experiences</span>
              <br />
              that make an impact.
            </motion.h1>
            <motion.p
              className="hero-intro"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              I'm <strong>Rakib Uddin</strong>, a Full-Stack Web Developer
              focused on building scalable, reliable, and user-friendly web
              applications.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a
                className="button button-secondary"
                href="/Rakib-Uddin-Resume.pdf"
                download
              >
                Download Resume <Download size={16} />
              </a>
            </motion.div>
            <motion.div
              className="hero-meta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span>
                <MapPin size={14} />
                {profile.location}
              </span>
              <span className="meta-divider" />
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={15} />
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={15} />
                LinkedIn
              </a>
            </motion.div>
          </div>
          <motion.div
            className="hero-photo-wrap"
            initial={{ opacity: 0, scale: 0.94, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
          >
            <div className="photo-orbit orbit-one" />
            <div className="photo-orbit orbit-two" />
            <div className="photo-frame">
              <img
                src="/images/profile.webp"
                alt="Rakib Uddin, Full-Stack Web Developer"
              />
            </div>
            <div className="photo-tag">
              <span className="tag-icon">
                <Code2 size={17} />
              </span>
              <span>
                <b>Developer</b>
                <small>Always learning & building</small>
              </span>
            </div>
            <div className="floating-chip chip-top">
              <Terminal size={15} /> &lt;code /&gt;
            </div>
            <div className="floating-chip chip-bottom">
              <Sparkles size={15} /> Thoughtful solutions
            </div>
          </motion.div>
          <a className="scroll-cue" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={15} />
          </a>
        </section>

        <section className="section-shell about-section" id="about">
          <div className="section-heading">
            <span className="section-kicker">01 / ABOUT</span>
            <h2>
              A little about <span className="gradient-text">me.</span>
            </h2>
          </div>
          <div className="about-grid">
            <div className="about-lead">
              <span className="quote-mark">“</span>
              <p>
                I enjoy turning complex problems into{" "}
                <em>simple, useful software.</em>
              </p>
            </div>
            <div className="about-body">
              <p>
                I'm a Computer Science and Engineering graduate from American
                International University-Bangladesh, with hands-on experience in
                full-stack web development.
              </p>
              <p>
                My work spans modern frontend development, backend APIs,
                database design, and cloud-based application development. I
                value clean architecture, thoughtful user experiences, and
                software that solves real-world problems.
              </p>
              <p>
                Beyond web development, I'm interested in scalable system
                design, artificial intelligence, robotics, embedded systems, and
                computer networking.
              </p>
              <div className="about-facts">
                <span>
                  <GraduationCap size={17} /> B.Sc. in CSE · AIUB
                </span>
                <span>
                  <MapPin size={17} /> Dhaka, Bangladesh
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell skills-section" id="skills">
          <div className="section-heading">
            <span className="section-kicker">02 / TOOLKIT</span>
            <h2>
              Technologies I <span className="gradient-text">work with.</span>
            </h2>
            <p className="section-description">
              A practical toolkit for building modern, maintainable web
              applications.
            </p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <motion.article
                  className="skill-card"
                  key={group.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <div className="skill-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section className="section-shell projects-section" id="projects">
          <div className="section-heading heading-row">
            <div>
              <span className="section-kicker">03 / SELECTED WORK</span>
              <h2>
                Projects built with{" "}
                <span className="gradient-text">purpose.</span>
              </h2>
              <p className="section-description">
                A selection of projects that reflect my approach to solving
                practical problems with software.
              </p>
            </div>
            <a
              className="text-link"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card ${project.accent}`}
                key={project.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div className="project-info">
                  <span className="project-number">
                    {project.number} — {project.type}
                  </span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-stack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.href} target="_blank" rel="noreferrer">
                      View source <Github size={15} />
                    </a>
                    {project.live && (
                      <a href={project.live} target="_blank" rel="noreferrer">
                        Live website <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="project-art">
                  <ProjectVisual type={project.visual} />
                  <span className="art-index">{project.number}</span>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-shell experience-section" id="experience">
          <div className="section-heading">
            <span className="section-kicker">04 / EXPERIENCE & EDUCATION</span>
            <h2>
              The path so <span className="gradient-text">far.</span>
            </h2>
          </div>
          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-marker">
                <BriefcaseBusiness size={17} />
              </div>
              <div className="timeline-content">
                <span className="timeline-date">
                  NOVEMBER 2025 — FEBRUARY 2026
                </span>
                <h3>Software Engineering Intern</h3>
                <h4>Annon Lab · Dhaka (Remote)</h4>
                <ul>
                  <li>
                    Participated in agile development processes while adapting
                    to changing requirements.
                  </li>
                  <li>
                    Documented development procedures to create useful
                    references for the team.
                  </li>
                  <li>
                    Collaborated with software engineers to develop and test
                    application procedures for system efficiency.
                  </li>
                </ul>
              </div>
            </article>
            <article className="timeline-item">
              <div className="timeline-marker">
                <GraduationCap size={17} />
              </div>
              <div className="timeline-content">
                <span className="timeline-date">2021 — 2025</span>
                <h3>Bachelor of Science in Computer Science & Engineering</h3>
                <h4>American International University-Bangladesh (AIUB)</h4>
                <p>Undergraduate degree in Computer Science and Engineering.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section-shell github-section" id="github">
          <div className="github-panel">
            <div className="github-copy">
              <span className="section-kicker">
                05 / OPEN SOURCE & ACTIVITY
              </span>
              <h2>
                Code, learn, <span className="gradient-text">repeat.</span>
              </h2>
              <p>
                Explore my public repositories and development work on GitHub.
                The profile figures below are fetched from GitHub's public API
                when available.
              </p>
              <a
                className="button button-primary"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                Visit GitHub profile <ArrowUpRight size={16} />
              </a>
              <small className="api-note">
                {githubLoaded
                  ? "Live profile data loaded from GitHub."
                  : "Showing available profile information; live data may be temporarily unavailable."}
              </small>
            </div>
            <div className="github-data">
              <div className="github-stat">
                <span>
                  <Layers3 size={17} /> Public repositories
                </span>
                <b>{stats.public_repos}</b>
              </div>
              <div className="github-stat">
                <span>
                  <Star size={17} /> Stars across repositories
                </span>
                <b>{stats.total_stars}</b>
              </div>
              <div className="github-stat">
                <span>
                  <GitFork size={17} /> Forks
                </span>
                <b>{stats.forks}</b>
              </div>
              <div className="github-stat">
                <span>
                  <Github size={17} /> Followers
                </span>
                <b>{stats.followers}</b>
              </div>
              <div className="language-block">
                <span className="language-title">
                  <Code2 size={17} /> Languages across public repositories
                </span>
                <div className="language-tags">
                  {stats.languages.map((language) => (
                    <span key={language}>{language}</span>
                  ))}
                </div>
              </div>
              <div className="github-footnote">
                <GitCommitHorizontal size={15} /> GitHub API rate limits may
                affect live statistics. Visit the profile for the latest
                contribution graph.
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell contact-section" id="contact">
          <div className="contact-panel">
            <span className="section-kicker">06 / GET IN TOUCH</span>
            <h2>
              Have a project in <span className="gradient-text">mind?</span>
            </h2>
            <p>
              I'm interested in software engineering opportunities, meaningful
              collaborations, and building useful products. Feel free to reach
              out.
            </p>
            <a
              className="button button-primary contact-cta"
              href={`mailto:${profile.email}?subject=Hello%20Rakib`}
            >
              Let's talk <ArrowUpRight size={17} />
            </a>
            <div className="contact-grid">
              <a href={`mailto:${profile.email}`}>
                <span className="contact-icon">
                  <Mail size={18} />
                </span>
                <span>
                  <small>EMAIL</small>
                  <b>{profile.email}</b>
                </span>
                <ArrowUpRight size={15} />
              </a>
              <a href={`tel:${profile.phoneHref}`}>
                <span className="contact-icon">
                  <Phone size={18} />
                </span>
                <span>
                  <small>PHONE</small>
                  <b>{profile.phone}</b>
                </span>
                <ArrowUpRight size={15} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="contact-icon">
                  <Linkedin size={18} />
                </span>
                <span>
                  <small>LINKEDIN</small>
                  <b>Connect professionally</b>
                </span>
                <ArrowUpRight size={15} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <span className="contact-icon">
                  <Github size={18} />
                </span>
                <span>
                  <small>GITHUB</small>
                  <b>Explore my repositories</b>
                </span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="brand">
          <span className="brand-mark">
            R<span>.</span>
          </span>
          <span>RAKIB UDDIN</span>
        </a>
        <span>Designed & built with care.</span>
        <span>© {new Date().getFullYear()} Rakib Uddin</span>
      </footer>
      <a className="back-top" href="#home" aria-label="Back to top">
        <ArrowDownRight size={17} />
      </a>
    </>
  );
}

export default App;
