import { useEffect, useRef, useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Check, Copy, FileText, Mail } from 'lucide-react'
import { links, isConfigured } from '../profile'
import s from './UI.module.css'

export function Reveal({ children, className }) {
  const reduced = useReducedMotion()
  return (
    <m.div className={className} initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.04 }}
      transition={{ duration: reduced ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  )
}

export function Spotlight({ children, className = '', id }) {
  const light = useRef(null)
  const reduced = useReducedMotion()

  function move(event) {
    if (reduced || event.pointerType === 'touch') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const dx = event.clientX - bounds.left
    const dy = event.clientY - bounds.top
    // Move one pre-painted gradient, without rendering React on pointer movements.
    light.current.style.transform = 'translate3d(' + dx + 'px, ' + dy + 'px, 0)'
  }

  return (
    <article id={id} className={s.card + ' ' + className} onPointerMove={move}>
      <span aria-hidden="true" className={s.light} ref={light} />
      {children}
    </article>
  )
}

export function Tags({ items }) {
  return <ul className={s.tags}>{items.map(item => <li key={item}>{item}</li>)}</ul>
}

export function Button({ href, primary, compact, ...props }) {
  const Element = href ? 'a' : 'button'
  const classes = [s.button, primary && s.primary, compact && s.compact].filter(Boolean)
  return <Element className={classes.join(' ')} href={href} {...props} />
}

export function ResumeButton({ onPreview }) {
  const action = isConfigured(links.resume)
    ? { href: links.resume, target: '_blank', rel: 'noopener noreferrer' }
    : { onClick: onPreview }
  return <Button {...action}><FileText size={18} />View resume</Button>
}

// The icon set no longer ships brand marks. Keep just these two paths locally.
function Brand({ name }) {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {name === 'github'
        ? <path d="M12 .8a11.5 11.5 0 0 0-3.64 22.4c.58.11.79-.25.79-.55v-2.12c-3.2.7-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.77 2.7 1.26 3.36.96.11-.75.41-1.26.74-1.55-2.55-.29-5.23-1.27-5.23-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0C17.12 5.28 18.09 5.59 18.09 5.59c.63 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.38-5.25 5.67.42.36.79 1.06.79 2.15v3.1c0 .31.2.67.79.55A11.5 11.5 0 0 0 12 .8Z" />
        : <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm4.7 8H4.3v10.7h3.4V9ZM6 3.7a1.96 1.96 0 1 0 .01 3.92A1.96 1.96 0 0 0 6 3.7ZM9.8 9v10.7h3.3v-5.3c0-1.4.27-2.8 2.01-2.8 1.72 0 1.75 1.6 1.75 2.92v5.18h3.32v-5.86c0-2.89-.63-5.08-3.98-5.08a3.5 3.5 0 0 0-3.19 1.75V9H9.8Z" />}
    </svg>
  )
}

const networks = [['github', 'GitHub'], ['linkedin', 'LinkedIn']]

export function Socials({ compact = false, onContact }) {
  return (
    <div className={compact ? s.compactSocials : s.socials}>
      {networks.map(([key, label]) => {
        const content = <><Brand name={key} />{!compact && label}</>
        if (isConfigured(links[key])) {
          return <a key={key} href={links[key]} aria-label={label} title={label}
            target="_blank" rel="noopener noreferrer">{content}</a>
        }
        return compact
          ? <button key={key} onClick={onContact} aria-label={label + ' contact details'} title={label}>{content}</button>
          : <span key={key}><Brand name={key} />{links[key]}</span>
      })}
    </div>
  )
}

export function EmailActions() {
  const [message, setMessage] = useState('')
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 2400)
    return () => clearTimeout(timer)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(links.email)
      setMessage('Copied')
    } catch {
      setMessage('Select the email address to copy it.')
    }
  }

  if (!isConfigured(links.email)) return <span className={s.placeholder}><Mail size={18} />{links.email}</span>
  return (
    <div className={s.email}>
      <Button primary href={'mailto:' + links.email}><Mail size={18} />{links.email}</Button>
      <button onClick={copy} title="Copy email address" aria-label="Copy email address">
        {message === 'Copied' ? <Check size={19} /> : <Copy size={19} />}
      </button>
      <span role="status">{message}</span>
    </div>
  )
}
