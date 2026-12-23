import { Folders, Plus, Sprout } from 'lucide-react'
import { projects } from '../profile'
import kisan from '../assets/kisan.webp'
import drive from '../assets/drive.webp'
import { Reveal, Tags } from './UI'
import s from './Projects.module.css'

const artwork = {
  kisan: { cover: kisan, Icon: Sprout },
  drive: { cover: drive, Icon: Folders },
}

export function ProjectCover({ project, dialog = false }) {
  const { cover, Icon } = artwork[project.id]
  const Heading = dialog ? 'h2' : 'h3'
  return (
    <div className={s.cover}>
      <img width="1200" height="480" loading="lazy" decoding="async" src={cover} alt="" />
      <Heading id={dialog ? 'dialog-title' : undefined}>
        <Icon strokeWidth={1.8} aria-hidden="true" />
        {project.id === 'kisan' ? <>Digital<br />Kisan Hub</> : project.title}
      </Heading>
    </div>
  )
}

export default function Projects({ onProject }) {
  return (
    <Reveal className={s.grid}>
      {projects.map(project =>
        <article className={s.project} key={project.id}>
          <ProjectCover project={project} />
          <div className={s.details}>
            <p>{project.summary}</p>
            <Tags items={project.tags} />
            <button type="button" aria-haspopup="dialog" aria-label={'View ' + project.title + ' details'}
              onClick={() => onProject(project)}>
              View project <Plus size={17} />
            </button>
          </div>
        </article>
      )}
    </Reveal>
  )
}
