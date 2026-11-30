'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { ChevronDown, CircleHelp, X } from 'lucide-react'
import { AssistantChat } from '@/components/assistant-chat'

const pageLabels: Record<string, string> = {
  '/': 'Greenova home',
  '/map': 'Nature map',
  '/learn': 'Conservation learning',
  '/advisor': 'Opportunity evaluator',
}

export function SiteGuide() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  return <div className="site-guide">
    {open && <section className="site-guide-panel" id="site-guide-panel" aria-label="Greenova website help">
      <div className="site-guide-head"><span className="site-guide-icon"><CircleHelp size={18}/></span><div><strong>Need a hand?</strong><small>Greenova website guide</small></div><button type="button" onClick={() => setOpen(false)} aria-label="Close website guide"><X size={17}/></button></div>
      <AssistantChat mode="guide" context={{ page: pageLabels[pathname] ?? 'Greenova', availablePages: ['Home', 'Nature map', 'Conservation learning', 'Opportunity evaluator'], pagePath: pathname }} suggestions={['Where can I explore nature sites?', 'How do I get conservation help?']} placeholder="Ask how to use Greenova…" />
    </section>}
    <button className="site-guide-trigger" type="button" aria-expanded={open} aria-controls={open ? 'site-guide-panel' : undefined} onClick={() => setOpen((value) => !value)}><CircleHelp size={18}/><span>{open ? 'Close help' : 'Need a hand?'}</span>{open ? <ChevronDown size={15}/> : null}</button>
  </div>
}
