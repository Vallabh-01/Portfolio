import { useLayoutEffect, useRef } from 'react'
import { Printer, X } from 'lucide-react'
import { internship, isConfigured, links, projectLinks, projects } from '../profile'
import { Button, EmailActions, Socials, Tags } from './UI'
import { ProjectCover } from './Projects'
import s from './Details.module.css'

function ProjectDetails({ project }) {
  const urls = projectLinks[project.id]
  return (
    <>
      <ProjectCover project={project} dialog />
      <div className={s.body}>
        <p className={s.meta}>{project.type}</p>
        <p>{project.overview}</p>
        <ul className={s.features}>
          {project.features.map(([name, body]) => <li key={name}><h3>{name}</h3><p>{body}</p></li>)}
        </ul>
        <Tags items={project.tags} />
        {(isConfigured(urls.demo) || isConfigured(urls.source)) &&
          <div className={s.actions}>
            {isConfigured(urls.demo) && <Button primary href={urls.demo} target="_blank" rel="noopener noreferrer">Live demo</Button>}
            {isConfigured(urls.source) && <Button href={urls.source} target="_blank" rel="noopener noreferrer">Source code</Button>}
          </div>}
      </div>
    </>
  )
}

function Resume() {
  return (
    <div className={s.resume + ' ' + s.body}>
      <h2 id="dialog-title">Vallabh Pandav</h2>
      <p>Frontend Developer &amp; SaaS Support Engineer</p>
      <p className={s.meta}>Pune, India · Open to remote work across India</p>
      <div className={s.links}>
        {['email', 'linkedin', 'github'].filter(key => isConfigured(links[key])).map(key =>
          <a key={key} href={key === 'email' ? 'mailto:' + links[key] : links[key]}>{links[key]}</a>
        )}
      </div>
      <h3>Experience</h3>
      <strong>{internship.role} · {internship.company}</strong>
      <p>{internship.dates} · {internship.products}</p>
      <ul>{internship.work.map(item => <li key={item}>{item}</li>)}</ul>
      <h3>Technical skills</h3>
      <p>JavaScript, React.js, Kendo UI, HTML, CSS, REST APIs, Postman, MySQL, PostgreSQL, T-SQL, C# and ASP.NET Core fundamentals, Git, Bitbucket, Jira and Bugzilla.</p>
      <h3>Projects</h3>
      {projects.map(project => <p key={project.id}><strong>{project.title}</strong> · {project.summary} {project.tags.join(', ')}.</p>)}
      <h3>Education</h3>
      <p>Master of Computer Applications (MCA), 2026<br />Dr. D. Y. Patil School of Science &amp; Technology, Pune</p>
      <div className={s.actions}>
        <Button primary onClick={() => window.print()}><Printer size={17} />Print or save PDF</Button>
      </div>
    </div>
  )
}

function Contact() {
  return (
    <div className={s.body}>
      <h2 id="dialog-title">Get in touch</h2>
      <p>Vallabh Pandav · Pune, India</p>
      <EmailActions />
      <Socials />
    </div>
  )
}

export default function Details({ content, close }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  return (
    <dialog ref={dialog} className={s.dialog} aria-labelledby="dialog-title"
      onCancel={close} onClick={event => {
        if (event.target === dialog.current) close()
      }}>
      <div className={s.panel}>
        <button className={s.close} aria-label="Close dialog" onClick={close}><X size={20} /></button>
        {content === 'resume' ? <Resume />
          : content === 'contact' ? <Contact />
          : <ProjectDetails project={content} />}
      </div>
    </dialog>
  )
}
