import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { personal } from '../data/siteData'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'outreach', label: 'Outreach' },
  { id: 'honors', label: 'Honors' },
  { id: 'cv', label: 'CV' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const onNavigate = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#d9ddcf] bg-[#f8f6f0]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between px-5 py-4 md:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-heading text-lg text-[#2f5d50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] focus-visible:ring-offset-2"
        >
          {personal.name}
        </button>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="text-sm font-medium text-[#1f2933] transition hover:text-[#2f5d50] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50] focus-visible:ring-offset-2"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md border border-[#b9c2ab] p-2 text-[#2f5d50] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          className="border-t border-[#d9ddcf] bg-[#f8f6f0] px-5 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-[#1f2933] hover:bg-[#eef1e7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2f5d50]"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
