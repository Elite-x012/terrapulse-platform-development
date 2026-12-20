'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AudioLines, Leaf, MapPinned, Sprout, Sparkles } from 'lucide-react'

const links = [
  { href: '/', label: 'Overview' },
  { href: '/map', label: 'Ecosystem map' },
  { href: '/learn', label: 'EcoLearn AI' },
  { href: '/advisor', label: 'BioValue AI' },
]

export function IntelligenceNav() {
  const pathname = usePathname()
  return (
    <header className="intel-nav">
      <Link className="intel-brand" href="/" aria-label="BioValue RW overview">
        <span className="intel-mark"><Leaf size={18} /><AudioLines size={11} /></span>
        <span>BioValue<span> RW</span></span>
      </Link>
      <nav aria-label="BioValue RW intelligence" className="intel-links">
        {links.map((link) => {
          const Icon = link.href === '/map' ? MapPinned : link.href === '/learn' ? Sprout : Sparkles
          return <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined}>
            {link.href !== '/' && <Icon size={14} />}{link.label}
          </Link>
        })}
      </nav>
      <Link className="intel-nav-cta" href="/advisor">Explore an idea <Sparkles size={14} /></Link>
    </header>
  )
}
