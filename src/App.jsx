import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Code2, Github, Linkedin,
  Mail, Menu, X, Workflow, Database, Blocks, Server, ChevronRight,
  MapPin, Sparkles, Phone, Download, ExternalLink
} from 'lucide-react'

const profile = {
  name: 'Divya G H',
  role: 'Frappe Certified ERPNext Developer',
  location: 'Bangalore, India',
  email: 'divyamanu9598@gmail.com',
  phone: '+91 8431025306',
  linkedin: 'https://www.linkedin.com/in/divya-g-h-1a3911228',
  github: '', // Paste your repo or profile link here. The GitHub buttons appear once it is filled.
  resume: `${import.meta.env.BASE_URL}Divya_G_H_Resume.pdf`,
  years: '4.5+',
}

const skills = [
  { name: 'Frappe Framework', level: 'Advanced', icon: Blocks, detail: 'Custom DocTypes, controllers, hooks, workflows, permissions and reports' },
  { name: 'ERPNext', level: 'Advanced', icon: Workflow, detail: 'Sales, Purchase, Stock, Manufacturing and Accounts workflows' },
  { name: 'Python', level: 'Backend', icon: Code2, detail: 'Business logic, server scripts, integrations and automation' },
  { name: 'JavaScript', level: 'Frontend', icon: Code2, detail: 'Client scripts, form customizations and interactive UI' },
  { name: 'SQL & MariaDB', level: 'Database', icon: Database, detail: 'Queries, reporting, data validation and troubleshooting' },
  { name: 'REST API', level: 'Integration', icon: Server, detail: 'Third-party services and application integrations' },
]

const projects = [
  {
    number: '01', category: 'ERPNext · Manufacturing', title: 'Manufacturing ERP Customization',
    description: 'Extended ERPNext manufacturing workflows with production planning validations, extra-quantity handling, stock controls and operational reports.',
    tags: ['ERPNext v16', 'Frappe', 'Python', 'MariaDB'],
    outcome: 'More controlled production planning and clearer shop-floor visibility.',
  },
  {
    number: '02', category: 'Custom Application · Automotive', title: 'Vehicle Management System',
    description: 'Designed vehicle selection and pricing workflows with model search, ex-showroom and on-road price visibility, plus an approval flow for insurance removal requests.',
    tags: ['Frappe', 'Python', 'JavaScript', 'Workflow'],
    outcome: 'A structured vehicle sales process with approval-based changes.',
  },
  {
    number: '03', category: 'Integration · Communication', title: 'WhatsApp Integration for ERPNext',
    description: 'Worked on connecting ERPNext business events with WhatsApp messaging templates for sales, outstanding, stock, production and purchase communication.',
    tags: ['WhatsApp API', 'ERPNext', 'Python', 'REST API'],
    outcome: 'Business updates can reach users through a familiar communication channel.',
  },
  {
    number: '04', category: 'Reporting · Business Operations', title: 'Custom Reports & Reconciliation',
    description: 'Built tailored reports and reconciliation utilities to make transaction follow-up, operational review and business data analysis easier.',
    tags: ['Frappe Reports', 'SQL', 'Python', 'Excel'],
    outcome: 'Decision-ready reporting aligned with business processes.',
  },
]

const services = [
  ['ERPNext Customization', 'Custom DocTypes, forms, scripts, workflows and reports tailored to your process.'],
  ['Business Process Automation', 'Reduce repetitive work by connecting ERPNext workflows, validations and notifications.'],
  ['API & Third-party Integration', 'Connect ERPNext with external platforms and business services using APIs.'],
  ['Technical Support & Optimization', 'Debugging, performance investigation, deployment support and version upgrades.'],
]

const tel = `tel:${profile.phone.replace(/\s/g, '')}`
const roles = ['ERP solutions', 'Frappe apps', 'API integrations', 'automations']

const experience = [
  { company: 'Simple Techlabs Pvt. Ltd', role: 'ERPNext Developer', period: 'Apr 2026 – Present', text: 'ERPNext projects for manufacturing companies, including Mittal, Amba Auto and Amba Garments.' },
  { company: 'Promantia Business Solutions Pvt. Ltd', role: 'Technical Consultant', period: '2022 – Apr 2026', text: 'CRM customization with Acefone calling, site-to-site REST integration, biometric attendance and project support. Placed 2nd in a company hackathon with an AI call transcription tool for Frappe CRM.' },
  { company: 'Government Engineering College, Hassan', role: 'BE, Electronics & Communication', period: '2015 – 2019', text: '' },
]

function useEffects() {
  useEffect(() => {
    const root = document.documentElement
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onScroll = () => root.style.setProperty('--progress', window.scrollY / Math.max(1, root.scrollHeight - window.innerHeight))
    const onMove = (e) => {
      if (still) return
      root.style.setProperty('--x', `${e.clientX}px`)
      root.style.setProperty('--y', `${e.clientY}px`)
      const card = e.target.closest?.('.skill-card, .project-card, .service-card, .xp-card')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }
      const hero = document.querySelector('.profile-card')
      if (hero) {
        const r = hero.getBoundingClientRect()
        const dx = (e.clientX - r.left - r.width / 2) / window.innerWidth
        const dy = (e.clientY - r.top - r.height / 2) / window.innerHeight
        hero.style.transform = `perspective(900px) rotateY(${dx * 22}deg) rotateX(${-dy * 22}deg)`
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', onMove) }
  }, [])
}

function Typed() {
  const [step, setStep] = useState({ i: 0, n: roles[0].length, del: false })
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const { i, n, del } = step
    const full = n === roles[i].length
    const t = setTimeout(() => {
      if (!del && full) setStep({ i, n, del: true })
      else if (del && n === 0) setStep({ i: (i + 1) % roles.length, n: 0, del: false })
      else setStep({ i, n: n + (del ? -1 : 1), del })
    }, !del && full ? 1600 : del ? 40 : 80)
    return () => clearTimeout(t)
  }, [step])
  return <span className="typed">{roles[step.i].slice(0, step.n)}</span>
}

const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const nav = [['About', '#about'], ['Skills', '#skills'], ['Work', '#work'], ['Services', '#services'], ['Contact', '#contact']]
  useEffects()
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen overflow-hidden bg-ink text-white">
      <div className="scroll-progress" /><div className="cursor-glow" /><div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}><span className="brand-mark">D</span><span>DIVYA<span className="brand-dot">.</span></span></a>
        <nav className="desktop-nav">{nav.map(([label, href]) => <a key={label} href={href}>{label}</a>)}</nav>
        <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>
      {menuOpen && <nav className="mobile-nav">{nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}</nav>}

      <main>
        <section id="home" className="hero section-wrap">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="hero-copy">
            <div className="availability"><span className="status-pulse" /> OPEN TO THE RIGHT OPPORTUNITY</div>
            <p className="hero-kicker">Hello, I'm</p>
            <h1>{profile.name}<span className="hero-period">.</span></h1>
            <h2 className="hero-role">I build <Typed /><br />that make business work better.</h2>
            <p className="hero-description">{profile.role} with {profile.years} years of experience turning business requirements into practical, scalable applications with Frappe, ERPNext and Python.</p>
            <div className="hero-actions"><a className="button-primary" href="#work">Explore my work <ArrowUpRight size={17} /></a><a className="button-quiet" href={profile.resume} download>Download resume <Download size={16} /></a><a className="button-quiet" href="#contact">Get in touch <ChevronRight size={16} /></a></div>
            <div className="hero-meta"><span><MapPin size={15} /> Based in {profile.location}</span><span><Sparkles size={15} /> Frappe Certified</span></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="profile-card"><div className="profile-card-top"><span className="mini-label">DEVELOPER PROFILE</span><span className="card-live"><i /> AVAILABLE</span></div><div className="avatar">DG<span>GH</span></div><h3>Build. Improve.<br /><em>Deliver.</em></h3><p>Engineering thoughtful solutions for real-world business challenges.</p><div className="card-stack"><span>FRAPPE</span><span>ERPNEXT</span><span>PYTHON</span></div><div className="card-bottom"><span>PORTFOLIO / 2026</span><Code2 size={17} /></div></div>
            <div className="float-chip chip-top"><Blocks size={17} /><span>Frappe Framework</span></div><div className="float-chip chip-bottom"><Workflow size={17} /><span>ERP Automation</span></div>
          </motion.div>
          <a href="#about" className="scroll-cue"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section id="about" className="section-wrap section-block">
          <SectionHeading eyebrow="01 / ABOUT ME" title="Developer mindset.\nBusiness-first thinking." text="I enjoy understanding how a business works and shaping technology around the people and processes behind it." />
          <div className="about-grid"><motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="about-copy"><p className="large-copy">I’m a Frappe Certified ERPNext Developer with <strong>4.5+ years of experience</strong> building and customizing business applications.</p><p>My work spans ERPNext implementation and customization, Python backend development, JavaScript client-side enhancements, integrations, reports and workflow automation. I collaborate with business teams to understand requirements and turn them into maintainable solutions.</p><p>I’m especially interested in solving real operational challenges across manufacturing, inventory, sales and business management.</p><a className="text-link" href="#contact">Let's discuss a project <ArrowUpRight size={16} /></a></motion.div>
            <div className="stats-grid"><div className="stat-card"><strong>4.5<span>+</span></strong><label>Years of experience</label></div><div className="stat-card"><strong>ERP</strong><label>Business systems focus</label></div><div className="stat-card"><strong>Python</strong><label>Backend development</label></div><div className="stat-card"><strong>Frappe</strong><label>Certified developer</label></div></div></div>
        </section>

        <section id="experience" className="section-wrap section-block"><SectionHeading title="Experience and education." /><div className="xp-list">{experience.map(x => <motion.div className="xp-card" key={x.company} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}><small>{x.period}</small><h3>{x.role}</h3><strong>{x.company}</strong>{x.text && <p>{x.text}</p>}</motion.div>)}</div></section>

        <section id="skills" className="section-wrap section-block"><SectionHeading eyebrow="02 / TECHNICAL TOOLKIT" title="Tools I work with." text="A practical toolkit for building, extending and integrating business applications." /><div className="skills-grid">{skills.map((skill, i) => { const Icon = skill.icon; return <motion.div className="skill-card" key={skill.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * .05 }}><div className="skill-icon"><Icon size={21} /></div><div className="skill-title-row"><h3>{skill.name}</h3><span>{skill.level}</span></div><p>{skill.detail}</p></motion.div> })}</div><div className="marquee"><div>{[0, 1].map(k => <ul key={k} aria-hidden={k === 1}>{['Git & GitHub', 'Docker', 'AWS EC2 & S3', 'Linux', 'Postman', 'Jenkins', 'Core Java', 'Spring Boot', 'PL/SQL', 'JIRA'].map(t => <li key={t}>{t}</li>)}</ul>)}</div></div></section>

        <section id="work" className="section-wrap section-block"><SectionHeading eyebrow="03 / SELECTED WORK" title="Turning requirements into results." text="A selection of solution areas reflecting the kind of ERP and business application work I do. Project descriptions are intentionally generalized; add approved screenshots and public links before publishing client work." /><div className="projects-list">{projects.map((project, i) => <motion.article className="project-card" key={project.number} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: i * .06 }}><div className="project-number">{project.number}</div><div className="project-main"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-outcome"><span>FOCUS</span>{project.outcome}</div></div><div className="project-arrow"><ArrowUpRight size={22} /></div></motion.article>)}</div></section>

        <section id="services" className="section-wrap section-block"><SectionHeading eyebrow="04 / WHAT I CAN HELP WITH" title="From business need to working solution." text="Support for teams looking to get more value from their ERP and connected applications." /><div className="services-grid">{services.map(([title, description], i) => <div className="service-card" key={title}><span className="service-index">0{i + 1}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight className="service-arrow" size={19} /></div>)}</div></section>

        <section className="section-wrap approach-block"><div className="approach-panel"><div><span className="eyebrow">HOW I APPROACH DEVELOPMENT</span><h2>Understand the process.<br /><em>Build the right solution.</em></h2></div><div className="approach-steps"><div><b>01</b><span><strong>Understand</strong><small>Listen to users and map the business requirement.</small></span></div><div><b>02</b><span><strong>Engineer</strong><small>Design clean, maintainable and practical solutions.</small></span></div><div><b>03</b><span><strong>Improve</strong><small>Test, refine and support the solution as needs evolve.</small></span></div></div></div></section>

        <section id="contact" className="section-wrap contact-section section-block"><span className="eyebrow">05 / CONTACT</span><h2>Have a business challenge<br />worth <em>solving?</em></h2><p>I'm happy to connect about ERPNext development, Frappe projects and relevant opportunities.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={20} /></a><div className="contact-bottom"><div className="social-links"><a href={tel}><Phone size={17} /> {profile.phone}</a><a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ExternalLink size={12} /></a>{profile.github && <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub <ExternalLink size={12} /></a>}<a href={profile.resume} download><Download size={17} /> Download resume</a></div></div></section>
      </main>
      <footer className="footer section-wrap"><a href="#home" className="brand"><span className="brand-mark">D</span><span>DIVYA<span className="brand-dot">.</span></span></a><span>Designed & built with care · © {new Date().getFullYear()} {profile.name}</span><a href="#home">BACK TO TOP ↑</a></footer>
    </div>
  )
}

export default App
