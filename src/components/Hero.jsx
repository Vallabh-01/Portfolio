import { Braces, CodeXml, Database, LayoutGrid, MapPin } from 'lucide-react'
import stack from '../assets/react-stack.webp'
import { Button, ResumeButton, Socials } from './UI'
import s from './Hero.module.css'

function Stack() {
  return (
    <div className={s.art}>
      <div className={s.scene}>
        <div className={s.grid} aria-hidden="true" />
        <img className={s.stack} src={stack} width="1254" height="1254" alt=""
          fetchPriority="high" decoding="async" />
        <svg className={s.lines} viewBox="0 0 600 500" fill="none" aria-hidden="true">
          <path d="M406 126 449 83H486M157 254 129 282H93M431 350 474 393H514" />
          {[[406,126],[157,254],[431,350]].map(([x,y]) =>
            <g key={x}><circle cx={x} cy={y} r="7" /><circle cx={x} cy={y} r="3" /></g>)}
        </svg>
        <a className={s.react} href="#frontend" aria-label="React.js skills"><CodeXml />React.js</a>
        <a className={s.api} href="#apis" aria-label="REST API skills"><Braces />REST API</a>
        <a className={s.sql} href="#sql" aria-label="SQL skills"><Database />SQL</a>
      </div>
    </div>
  )
}

export default function Hero({ onResume, onContact }) {
  return (
    <section id="home" aria-labelledby="name" className={s.hero}>
      <div className={s.content}>
        <div className={s.intro}>
          <div className={s.metadata}>
            <span className={s.status}>Available for work</span>
            <span className={s.location}><MapPin size={15} />Pune, India</span>
          </div>
          <h1 id="name">Vallabh Pandav<span aria-hidden="true" /></h1>
          <p className={s.role}>Frontend Developer <span>&amp;</span> SaaS Support Engineer</p>
          <p className={s.summary}>From enhancing healthcare SaaS interfaces to debugging APIs, investigating SQL data issues, and resolving live client tickets — I turn technical problems into reliable solutions.</p>
          <div className={s.actions}>
            <Button primary href="#projects"><LayoutGrid size={18} />View projects</Button>
            <ResumeButton onPreview={onResume} />
            <Socials compact onContact={onContact} />
          </div>
        </div>
        <Stack />
      </div>
    </section>
  )
}
