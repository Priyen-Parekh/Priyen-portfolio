'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react'
import Mark from './Mark'
const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Experience', '/experience'],
  ['Research', '/research'],
  ['Projects', '/projects'],
  ['Credentials', '/credentials'],
  ['Lab', '/playground'],
  ['Contact', '/contact'],
]
const extras = [
  ['Skills', '/skills'],
  ['Education', '/education'],
  ['Achievements', '/achievements'],
  ['Ask Priyen’s Portfolio', '/ask'],
]
export function Header() {
  const here = usePathname().replace(/\/$/, '') || '/'
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  useEffect(() => {
    function closeOutside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    document.addEventListener('keydown', escape)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('pointerdown', closeOutside)
    return () => {
      document.removeEventListener('keydown', escape)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('pointerdown', closeOutside)
    }
  }, [open])
  function changeTheme() {
    const root = document.documentElement
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light'
    root.dataset.theme = theme
    try {
      localStorage.setItem('priyen-theme', theme)
    } catch {}
  }
  return (
    <header ref={header} className="sitehead">
      <div
        className="wrap navrow"
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <Mark />
        <div className="actions">
          <button
            className="iconbtn themebtn"
            onClick={changeTheme}
            aria-label="Toggle light and dark themes"
          >
            <Sun size={21} />
            <Moon size={20} />
          </button>
          <Link className="resume-btn" href="/resume">
            Resume <ArrowUpRight size={16} strokeWidth={2} />
          </Link>
          <button
            className="iconbtn navtoggle"
            ref={toggle}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="nav" aria-label="Main" className={open ? 'mainnav opened' : 'mainnav'}>
          {[...nav, ...extras].map(([title, path], i) => (
            <Link
              prefetch={false}
              key={path}
              href={path}
              aria-current={
                here === path ? 'page' : here.startsWith(path + '/') ? 'location' : undefined
              }
              className={i >= nav.length ? 'extra' : ''}
            >
              {title}
            </Link>
          ))}
        </nav>
      </div>
      <div className="progress" aria-hidden="true" />
    </header>
  )
}
