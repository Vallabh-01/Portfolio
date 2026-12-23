import { Braces, CodeXml, Database, GitBranch, GraduationCap, Headset, Hospital, MapPin } from 'lucide-react'
import { internship, roles } from '../profile'
import { Reveal, Spotlight, Tags } from './UI'
import s from './Background.module.css'

const skills = [
  {
    id: 'frontend', title: 'Frontend development', Icon: CodeXml,
    description: 'I build responsive React interfaces and troubleshoot the connection between frontend interactions and backend APIs',
    tools: ['JavaScript', 'React.js', 'HTML5', 'CSS3', 'Kendo UI'],
    sample: <code><span>&lt;CropChart</span> data={'{prices}'} <span>/&gt;</span></code>,
  },
  {
    id: 'apis', title: 'APIs & backend', Icon: Braces,
    description: 'I test REST APIs, validate request and response payloads, and troubleshoot errors using Postman, with foundational knowledge of C# and ASP.NET Core.',
    tools: ['REST APIs', 'Postman', 'C#', 'ASP.NET Core'],
  },
  {
    id: 'workflow', title: 'Support & collaboration', Icon: GitBranch,
    description: 'I reproduce application issues, manage client tickets, and collaborate with QA to validate fixes.',
    tools: ['Git', 'Bitbucket', 'Jira', 'Bugzilla'],
  },
  {
    id: 'sql', title: 'SQL & databases', Icon: Database,
    description: 'I use SQL joins, subqueries, and aggregations to analyze application data, investigate inconsistencies, and troubleshoot database and reporting issues.',
    tools: ['MySQL', 'PostgreSQL', 'T-SQL'],
    sample: <code><span>SELECT</span> crop, <span>AVG</span>(price) <span>FROM</span> prices <span>GROUP BY</span> crop</code>,
  },
]

export function Experience() {
  return (
    <Reveal className={s.experience}>
      <div className={s.position}>
        <span className={s.icon}><Hospital size={28} strokeWidth={1.6} /></span>
        <div>
          <h3>{internship.role}</h3>
          <p>{internship.company}</p>
          <span className={s.date}>{internship.dates} · 6 months</span>
        </div>
      </div>
      <div className={s.production}>
        <h3>{internship.products}</h3>
        <ul>{internship.work.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
    </Reveal>
  )
}

export function Skills() {
  return (
    <Reveal className={s.skills}>
      {skills.map(({ id, title, Icon, description, tools, sample }) =>
        <Spotlight key={id} id={id} className={s[id]}>
          <Icon size={27} strokeWidth={1.65} />
          <h3>{title}</h3>
          <p>{description}</p>
          {sample}
          <Tags items={tools} />
        </Spotlight>
      )}
    </Reveal>
  )
}

export function About() {
  return (
    <Reveal className={s.about}>
      <Spotlight className={s.story}>
        <Headset size={27} strokeWidth={1.65} />
        <h3>From a client ticket to a reliable solution</h3>
        <p>Working on a live healthcare SaaS platform taught me to approach technical issues from the user's perspective. When something goes wrong, I investigate the UI behavior, inspect API responses, and validate the underlying data using SQL.</p>
        <p>What I enjoy most is connecting the dots across the application stack, identifying the root cause, implementing effective fixes, and improving the overall user experience.</p>
      </Spotlight>
      <Spotlight className={s.education}>
        <GraduationCap size={27} strokeWidth={1.65} />
        <div>
          <h3>Master of Computer Applications</h3>
          <p>Dr. D. Y. Patil School of Science &amp; Technology, Pune</p>
          <span className={s.date}>MCA · Class of 2026</span>
        </div>
      </Spotlight>
      <Spotlight className={s.location}>
        <MapPin size={27} strokeWidth={1.65} />
        <div><h3>Pune, India</h3><p>Open to local roles and remote work across India.</p></div>
      </Spotlight>
      <Spotlight className={s.roles}><h3>Roles I’m open to</h3><Tags items={roles} /></Spotlight>
    </Reveal>
  )
}
