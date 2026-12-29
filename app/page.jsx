"use client";

import { useEffect, useState } from "react";
import { seedProjects } from "../lib/projects";

const skills = [
  { title: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Tailwind"] },
  { title: "Backend", items: ["PHP / Laravel", "MySQL", "REST APIs", "WordPress", "Shopify", "Odoo ERP"] },
  { title: "Mobile & Design", items: ["React Native", "Photoshop", "Illustrator", "Figma", "UI/UX Design"] },
  { title: "Infrastructure", items: ["DigitalOcean", "Linode", "cPanel", "Linux Administration", "CI/CD", "SEO"] }
];

const experience = [
  {
    when: "June 2024 — Present",
    role: "IT Specialist & E-Commerce Specialist",
    company: "Mawajed Trading Company",
    points: [
      "Built and maintain an e-commerce website and dedicated mobile application.",
      "Integrated the Laravel storefront with Odoo ERP for seamless inventory and order operations.",
      "Manage cloud and on-premise infrastructure; achieved 300% sales growth within one year."
    ]
  },
  {
    when: "June 2021 — June 2024",
    role: "IT Specialist & Web Developer",
    company: "FullScreen Advertising Company",
    points: [
      "Designed and developed client websites across multiple industries.",
      "Configured cloud servers and CI/CD pipelines.",
      "Executed digital marketing campaigns (SEO and social media)."
    ]
  },
  {
    when: "Dec 2020 — May 2022",
    role: "Web Developer (Remote) & Network Technician",
    company: "Gardens Tech / Suaaed Future",
    points: [
      "Programmed and designed websites using PHP, JavaScript, and modern frameworks.",
      "Installed, configured, and maintained LAN/WAN networks."
    ]
  },
  {
    when: "Oct 2019 — Sep 2020",
    role: "Software Developer & Graphic Designer",
    company: "Diamond Digital",
    points: ["Developed software applications and produced graphic design assets for client projects."]
  }
];

export default function Home() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setProjects(seedProjects);
    fetch("/api/projects").then((r) => r.json()).then((d) => { if (d.projects?.length) setProjects(d.projects); }).catch(() => {});
  }, []);

  return (
    <>
      <nav>
        <div className="nav-inner">
          <a className="logo" href="#">faiz<span>.cc</span></a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <header className="hero container">
        <div className="tag">Full-Stack Developer</div>
        <h1>Hi, I'm Faiz Ahmed.<br />I build <span className="grad">websites, stores & apps</span> that grow businesses.</h1>
        <p>
          Resourceful IT Specialist and Full-Stack Developer with 6+ years of experience delivering
          end-to-end web and mobile solutions, cloud infrastructure, and e-commerce growth —
          including 300% revenue growth through technology integration.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">View My Work</a>
          <a className="btn btn-ghost" href="#contact">Let's Talk</a>
        </div>
        <div className="stats">
          <div className="stat"><b>6+</b><span>Years of experience</span></div>
          <div className="stat"><b>50+</b><span>Projects completed</span></div>
          <div className="stat"><b>300%</b><span>E-commerce sales growth</span></div>
          <div className="stat"><b>100%</b><span>Remote, worldwide</span></div>
        </div>
      </header>

      <section id="about" className="container">
        <h2>About Me</h2>
        <p className="sub">
          BSc in Information Systems (Sudan International University). I work across the full stack —
          design in Photoshop and Illustrator, frontends in React and Next.js, backends in Laravel and
          WordPress, mobile apps in React Native, and deployment on DigitalOcean, Linode, and cPanel.
          Since 2018 I have been building products for clients in different industries, taking ownership
          from design to deployment.
        </p>
      </section>

      <section id="skills" className="container">
        <h2>Skills</h2>
        <p className="sub">The tools I use to design, build, and ship.</p>
        <div className="skills">
          {skills.map((s) => (
            <div className="skill-card" key={s.title}>
              <h3>{s.title}</h3>
              <div className="chips">
                {s.items.map((i) => <span className="chip" key={i}>{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="container">
        <h2>Experience</h2>
        <p className="sub">Where I have worked and what I delivered.</p>
        <div className="timeline">
          {experience.map((job) => (
            <article className="job" key={job.company}>
              <div className="when">{job.when}</div>
              <h3>{job.role}</h3>
              <div className="company">{job.company}</div>
              <ul>
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="container">
        <h2>Projects</h2>
        <p className="sub">Selected work. More projects are added regularly.</p>
        <div className="projects">
          {projects.map((p) => (
            <article className="project" key={p.id}>
              {p.image
                ? <img src={p.image} alt={p.title} />
                : <div className="no-img">{p.title.slice(0, 1)}</div>}
              <div className="project-body">
                <div className="cat">{p.category}</div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="chips">
                  {(p.tech || []).map((t) => <span className="chip" key={t}>{t}</span>)}
                </div>
                {p.link && <a className="visit" href={p.link} target="_blank" rel="noreferrer">Visit project →</a>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="container">
        <div className="contact-card">
          <h2>Let's build something together</h2>
          <p>Available for remote contract work worldwide — websites, e-commerce stores, and mobile apps.</p>
          <a className="btn btn-primary" href="mailto:faiz.cn0@gmail.com">faiz.cn0@gmail.com</a>
        </div>
      </section>

      <footer>
        <div className="container">© {new Date().getFullYear()} Faiz Ahmed — faiz.cc</div>
      </footer>
    </>
  );
}
