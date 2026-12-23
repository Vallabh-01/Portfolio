import { useEffect, useRef, useState } from 'react'
import { Mail, Menu, X } from 'lucide-react'
import { Button } from './UI'
import s from './Header.module.css'

const sections = ['Home', 'Projects', 'Experience', 'Skills', 'About']

function useActiveSection() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const pages = [...sections, 'Contact'].map(name => document.getElementById(name.toLowerCase()))
    function update() {
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = pages.filter(node => node.getBoundingClientRect().top <= window.innerHeight * 0.3)
      setActive(end ? 'contact' : current.at(-1)?.id ?? 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return active
}

export function Logo() {
  return <a className={s.logo} href="#home" aria-label="Vallabh Pandav, home">
    <img src="/vp.svg" width="46" height="30" alt="" /><span />
  </a>
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const header = useRef(null)
  const active = useActiveSection()

  useEffect(() => {
    if (!open) return
    const outside = e => {
      if (!header.current?.contains(e.target)) setOpen(false)
    }
    function escape(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [open])

  return (
    <header ref={header} className={s.bar} onClick={e => {
      if (e.target.closest('a')) setOpen(false)
    }}>
      <div className={s.inner}>
        <Logo />
        <button ref={toggle} className={s.toggle} aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? s.open : ''}>
          {sections.map(name => {
            const id = name.toLowerCase()
            return <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{name}</a>
          })}
        </nav>
        <div className={s.action}>
          <Button compact href="#contact"><Mail size={16} />Get in touch</Button>
        </div>
      </div>
    </header>
  )
}
