import { useState } from 'react'
import { ChevronUp, Mail } from 'lucide-react'
import Header, { Logo } from './components/Header'
import Hero from './components/Hero'
import Projects from './components/Projects'
import { Experience, Skills, About } from './components/Background'
import { Button, EmailActions, Reveal, Socials } from './components/UI'
import Details from './components/Details'
import { isConfigured, links } from './profile'
import s from './App.module.css'
import { Analytics } from "@vercel/analytics/react"

function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={id + '-title'} className={s.section}>
      <h2 className={s.heading} id={id + '-title'}>{title}</h2>
      {children}
    </section>
  )
}

export default function App() {
  const [details, setDetails] = useState(null)
  const contact = () => setDetails('contact')
  return (
    <>
      <a className={s.skip} href="#main">Skip to main content</a>
      <Header />
      <main id="main">
        <Hero onResume={() => setDetails('resume')} onContact={contact} />
        <Section title="Featured projects" id="projects"><Projects onProject={setDetails} /></Section>
        <Section title="Experience" id="experience"><Experience /></Section>
        <Section title="Technical skills" id="skills"><Skills /></Section>
        <Section title="About me" id="about"><About /></Section>
        <section id="contact" className={s.contact} aria-labelledby="contact-title">
          <Reveal>
            <h2 id="contact-title">Let’s work together.</h2>
            <p>Hiring for frontend development or SaaS support in Pune or remotely in India? I’d like to hear about the role.</p>
            <div className={s.reach}>
              {isConfigured(links.email) ? <EmailActions /> :
                <Button primary onClick={contact}><Mail size={18} />Get in touch</Button>}
              <Socials compact onContact={contact} />
            </div>
          </Reveal>
        </section>
      </main>
      <footer className={s.footer}>
        <Logo />
        <small>© {new Date().getFullYear()} Vallabh Pandav</small>
        <a href="#home">Back to top <ChevronUp size={17} /></a>
      </footer>
      {details && <Details content={details} close={() => setDetails(null)} />}
    </>
  )
}
