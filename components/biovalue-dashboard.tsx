'use client'

import { useMemo, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { Activity, AlertTriangle, ArrowDownRight, ArrowRight, AudioLines, BarChart3, Bell, Bird, Check, ChevronDown, CircleHelp, Compass, Droplets, FilePlus2, Filter, Leaf, MapPin, Menu, MessageSquareText, Plus, Search, Send, ShieldCheck, Sprout, Trees, Waves, X } from 'lucide-react'

type Report = { id: string; title: string; place: string; type: string; status: string; date: string; color: string }

const initialReports: Report[] = [
  { id: 'BV-0248', title: 'Water clarity observation', place: 'Nyabugogo · Kigali', type: 'Water', status: 'Under review', date: 'Today, 09:42', color: 'blue' },
  { id: 'BV-0247', title: 'New bird calls near wetland edge', place: 'Nyandungu · Kigali', type: 'Biodiversity', status: 'Submitted', date: 'Yesterday', color: 'green' },
  { id: 'BV-0246', title: 'Community tree nursery update', place: 'Huye · Southern Province', type: 'Restoration', status: 'Verified', date: '24 May', color: 'lime' },
  { id: 'BV-0245', title: 'Runoff after heavy rainfall', place: 'Musanze · Northern Province', type: 'Land', status: 'Under review', date: '22 May', color: 'amber' },
]
const navItems = [
  { label: 'Overview', icon: BarChart3, href: '/' },
  { label: 'Ecosystem map', icon: MapPin, href: '/map' },
  { label: 'Environmental reports', icon: FilePlus2, href: '#reports' },
  { label: 'BioValue AI', icon: Activity, href: '#analyst' },
  { label: 'Biodiversity monitor', icon: AudioLines, href: '#biodiversity' },
  { label: 'EcoLearn AI', icon: Sprout, href: '/learn' },
  { label: 'Green opportunities', icon: Compass, href: '/advisor' },
  { label: 'Eco-Venture AI', icon: Leaf, href: '/advisor' },
  { label: 'Conservation projects', icon: Trees, href: '#projects' },
  { label: 'Impact analytics', icon: Activity, href: '#impact' },
]
const weekly = [34, 46, 38, 58, 48, 66, 53, 76, 64, 88, 70, 96]

export function BiovalueDashboard() {
  const [reports, setReports] = useState(initialReports)
  const [filter, setFilter] = useState('All activity')
  const [reportOpen, setReportOpen] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [search, setSearch] = useState('')
  const [title, setTitle] = useState('')
  const [district, setDistrict] = useState('')
  const [issue, setIssue] = useState('Water pollution')
  const [description, setDescription] = useState('')
  const [notice, setNotice] = useState('')
  const [prompt, setPrompt] = useState('')
  const [answer, setAnswer] = useState('')
  const [answerSource, setAnswerSource] = useState<'ai' | 'demo' | 'unavailable'>('demo')
  const [asking, setAsking] = useState(false)

  const filteredReports = useMemo(() => reports.filter((report) => {
    const matchesFilter = filter === 'All activity' || report.type === filter
    const matchesSearch = `${report.title} ${report.place} ${report.id}`.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  }), [filter, reports, search])

  function submitReport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const report: Report = {
      id: `BV-${String(249 + reports.length - initialReports.length).padStart(4, '0')}`,
      title: title.trim(), place: `${district.trim()} · Rwanda`, type: issue.split(' ')[0], status: 'Submitted', date: 'Just now', color: 'green',
    }
    setReports((current) => [report, ...current])
    setReportOpen(false)
    setTitle('')
    setDistrict('')
    setDescription('')
    setNotice(`Demo report ${report.id} added to this session. It has not been saved to a database.`)
    window.setTimeout(() => setNotice(''), 6000)
  }

  async function askAnalyst(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const question = prompt.trim()
    if (!question || asking) return
    setAsking(true)
    setAnswer('')
    try {
      const response = await fetch('/api/guide', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode: 'environment', message: question, context: { page: 'BioValue environmental analyst', dataMode: 'demonstration' } }) })
      const result = await response.json()
      setAnswer(result.answer ?? 'The analyst could not prepare a response right now. Please try again.')
      setAnswerSource(result.source === 'ai' ? 'ai' : 'demo')
    } catch {
      setAnswerSource('unavailable')
      setAnswer('The AI endpoint is not available right now. You can still explore the clearly labeled demo data and learning resources.')
    } finally {
      setAsking(false)
      setPrompt('')
    }
  }

  return <div className="bv-app">
    <aside className={`bv-sidebar ${mobileNav ? 'bv-sidebar-open' : ''}`}>
      <Link href="/" className="bv-brand" aria-label="BioValue RW overview"><span className="bv-brand-icon"><Leaf size={19}/></span><span><b>BioValue</b><small>RW · FIELD INTELLIGENCE</small></span></Link>
      <div className="bv-workspace-label">WORKSPACE <ChevronDown size={13}/></div>
      <nav className="bv-navigation" aria-label="Main navigation">
        {navItems.map(({ label, icon: Icon, href }) => <Link key={label} href={href} className={label === 'Overview' ? 'bv-nav-link bv-nav-active' : 'bv-nav-link'} onClick={() => setMobileNav(false)}><Icon size={16}/><span>{label}</span>{label === 'Environmental reports' && <span className="bv-nav-count">4</span>}</Link>)}
      </nav>
      <div className="bv-sidebar-bottom"><div className="bv-plan-card"><span className="bv-plan-icon"><ShieldCheck size={17}/></span><b>Responsible by design</b><p>Observations are community signals, not formal assessments.</p><a href="#about">Our evidence principles <ArrowRight size={13}/></a></div><button className="bv-profile"><span className="bv-avatar">F</span><span><b>Field observer</b><small>Community workspace</small></span><ChevronDown size={14}/></button></div>
    </aside>
    {mobileNav && <button className="bv-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)}/>}
    <main className="bv-main">
      <header className="bv-topbar"><button className="bv-menu-toggle" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu size={20}/></button><div className="bv-breadcrumb">Rwanda <span>/</span> <b>Overview</b></div><div className="bv-top-actions"><span className="bv-demo-pill"><i/> DEMO ENVIRONMENT</span><button className="bv-icon-button" aria-label="Notifications"><Bell size={17}/><i/></button><span className="bv-top-avatar">F</span></div></header>
      <div className="bv-content">
        <section className="bv-welcome"><div><div className="bv-eyebrow"><span/> MONDAY, 30 NOVEMBER 2026 <span className="bv-eyebrow-divider"/> RWANDA FIELD INTELLIGENCE</div><h1>Good morning, <em>observer.</em></h1><p>Community observations are helping build a clearer picture of Rwanda&apos;s changing ecosystems.</p></div><button className="bv-primary-button" onClick={() => setReportOpen(true)}><Plus size={17}/> Submit an observation</button></section>
        <div className="bv-demo-notice"><span><CircleHelp size={16}/></span><p><b>Demonstration workspace</b> Sample figures and example observations are illustrative, not verified environmental measurements.</p><button onClick={() => setNotice('This build is in demo mode. Supabase is connected, but its schema could not be read in this session.')}>Why demo data? <ArrowRight size={13}/></button></div>
        <section className="bv-stat-grid" aria-label="Platform overview statistics">
          <article className="bv-stat-card"><div className="bv-stat-heading"><span className="bv-stat-icon stat-forest"><FilePlus2 size={17}/></span><span className="bv-stat-delta"><ArrowDownRight size={13}/> +12%</span></div><strong>248</strong><span>Environmental reports</span><small>Across the demo workspace</small><svg className="bv-sparkline spark-green" viewBox="0 0 110 34" aria-hidden="true"><path d="M1 28 C14 25 15 20 27 23 S41 27 49 17 S62 19 69 14 S81 18 89 8 S100 11 109 3"/></svg></article>
          <article className="bv-stat-card"><div className="bv-stat-heading"><span className="bv-stat-icon stat-blue"><Waves size={17}/></span><span className="bv-stat-caption">FIELD NOTES</span></div><strong>86</strong><span>Ecosystem observations</span><small>Water, forest, land & habitat</small><svg className="bv-sparkline spark-blue" viewBox="0 0 110 34" aria-hidden="true"><path d="M1 26 C12 21 17 28 27 17 S40 23 50 14 S63 20 74 9 S90 15 98 7 S105 7 109 2"/></svg></article>
          <article className="bv-stat-card" id="biodiversity"><div className="bv-stat-heading"><span className="bv-stat-icon stat-violet"><Bird size={17}/></span><span className="bv-stat-caption">SOUND MONITOR</span></div><strong>132</strong><span>Biodiversity recordings</span><small>Species not independently confirmed</small><svg className="bv-sparkline spark-violet" viewBox="0 0 110 34" aria-hidden="true"><path d="M1 29 C13 27 15 15 26 20 S37 25 47 12 S59 21 68 16 S80 19 88 7 S101 12 109 4"/></svg></article>
          <article className="bv-stat-card"><div className="bv-stat-heading"><span className="bv-stat-icon stat-amber"><AlertTriangle size={17}/></span><span className="bv-stat-caption">HUMAN REVIEW</span></div><strong>18</strong><span>Reports to review</span><small>Not confirmed environmental risks</small><svg className="bv-sparkline spark-amber" viewBox="0 0 110 34" aria-hidden="true"><path d="M1 25 C13 22 17 28 28 17 S39 20 49 11 S62 18 73 13 S83 19 91 8 S103 12 109 3"/></svg></article>
        </section>
        <section className="bv-dashboard-grid">
          <article className="bv-panel bv-activity-panel"><div className="bv-panel-header"><div><span className="bv-section-label">COMMUNITY SIGNALS</span><h2>Observation activity</h2></div><button className="bv-period-select">Last 12 weeks <ChevronDown size={14}/></button></div><div className="bv-chart-summary"><strong>86</strong><span>example observations recorded <b>+14.2%</b></span></div><div className="bv-chart" role="img" aria-label="Illustrative weekly observation activity, steadily increasing across 12 weeks">{weekly.map((value, index) => <div className="bv-chart-column" key={index}><span className={index === 11 ? 'bv-chart-bar bv-chart-bar-highlight' : 'bv-chart-bar'} style={{ height: `${value}%` }} title={`Week ${index + 1}: ${value} illustrative activity units`}/><small>{['W1','W2','W3','W4','W5','W6','W7','W8','W9','W10','W11','W12'][index]}</small></div>)}</div><div className="bv-chart-foot"><span><i/> Community submissions</span><span>Illustrative activity · not a population measure</span></div></article>
          <article className="bv-panel bv-health-panel"><div className="bv-panel-header"><div><span className="bv-section-label">FIELD COVERAGE</span><h2>Ecosystems observed</h2></div><button className="bv-more-button" aria-label="Explore map"><ArrowRight size={17}/></button></div><div className="bv-health-score"><div className="bv-donut" aria-label="Distribution of example observations"><span><b>86</b><small>signals</small></span></div><div className="bv-health-copy"><b>4 ecosystem types</b><span>in this demonstration</span><small><i/> No ecological health score inferred</small></div></div><div className="bv-ecosystem-list"><div><span><i className="eco-dot eco-water"/> Wetlands & water</span><b>34 <small>40%</small></b></div><div><span><i className="eco-dot eco-forest"/> Forest & trees</span><b>24 <small>28%</small></b></div><div><span><i className="eco-dot eco-land"/> Land & soil</span><b>18 <small>21%</small></b></div><div><span><i className="eco-dot eco-bio"/> Biodiversity</span><b>10 <small>11%</small></b></div></div><Link className="bv-text-link" href="/map">Explore ecosystem map <ArrowRight size={14}/></Link></article>
        </section>
        <section className="bv-lower-grid" id="reports">
          <article className="bv-panel bv-reports-panel"><div className="bv-panel-header"><div><span className="bv-section-label">COMMUNITY REPORTING</span><h2>Recent observations</h2></div><button className="bv-secondary-button" onClick={() => setReportOpen(true)}><Plus size={15}/> New report</button></div><div className="bv-report-toolbar"><div className="bv-search"><Search size={15}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search reports" aria-label="Search reports"/></div><label className="bv-filter"><Filter size={14}/><select aria-label="Filter reports" value={filter} onChange={(event) => setFilter(event.target.value)}><option>All activity</option><option>Water</option><option>Biodiversity</option><option>Restoration</option><option>Land</option></select></label></div><div className="bv-report-list">{filteredReports.length ? filteredReports.slice(0, 5).map((report) => <div className="bv-report-row" key={report.id}><span className={`bv-report-icon ${report.color}`}>{report.type === 'Water' ? <Droplets size={16}/> : report.type === 'Biodiversity' ? <Bird size={16}/> : report.type === 'Restoration' ? <Sprout size={16}/> : <Trees size={16}/>}</span><div className="bv-report-details"><b>{report.title}</b><span><MapPin size={12}/>{report.place}</span></div><span className={`bv-status status-${report.status.toLowerCase().replace(' ', '-')}`}>{report.status}</span><time>{report.date}</time></div>) : <div className="bv-empty">No observations match these filters.</div>}</div><button className="bv-view-all" onClick={() => { setFilter('All activity'); setSearch('') }}>View all observations <ArrowRight size={14}/></button></article>
          <article className="bv-map-card"><div className="bv-map-image"><div className="bv-map-grid-lines"/><div className="bv-map-shape shape-a"/><div className="bv-map-shape shape-b"/><div className="bv-map-shape shape-c"/><svg className="bv-river-line" viewBox="0 0 420 230" preserveAspectRatio="none" aria-hidden="true"><path d="M56 10 C130 45 70 76 190 95 S206 152 302 142 S320 196 403 212"/></svg>{[[23,27],[45,48],[62,35],[75,68],[38,78],[81,28]].map(([x,y], index) => <span key={index} className={`bv-map-marker marker-${index % 3}`} style={{ left: `${x}%`, top: `${y}%` }}><i/></span>)}<span className="bv-map-label map-kigali">KIGALI</span><span className="bv-map-label map-huye">HUYE</span><span className="bv-map-label map-musanze">MUSANZE</span><div className="bv-map-credit">Illustrative map activity · not verified submissions</div></div><div className="bv-map-info"><div><span className="bv-section-label">RWANDA · FIELD VIEW</span><h2>Explore the landscape</h2><p>Browse demonstration observations across the country.</p></div><Link href="/map" className="bv-map-link" aria-label="Open interactive ecosystem map"><ArrowRight size={17}/></Link></div></article>
        </section>
        <section className="bv-feature-grid" id="projects">
          <article className="bv-feature-card bv-ai-feature" id="analyst"><span className="bv-feature-icon"><Activity size={17}/></span><span className="bv-section-label">BIOVALUE AI · PRELIMINARY GUIDANCE</span><h2>Make sense of a field note.</h2><p>Ask about a possible concern, evidence gaps or useful next steps. This does not replace expert assessment.</p><form className="bv-analyst-form" onSubmit={askAnalyst}><label className="sr-only" htmlFor="bv-analyst-prompt">Describe an environmental observation</label><input id="bv-analyst-prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="Describe an environmental observation…" maxLength={2000}/><button type="submit" disabled={asking || !prompt.trim()} aria-label="Ask BioValue AI">{asking ? <span className="bv-mini-spinner"/> : <Send size={15}/>}</button></form>{answer && <div className="bv-analyst-answer" role="status"><b>{answerSource === 'ai' ? 'AI-assisted preliminary response' : answerSource === 'demo' ? 'Demo guidance · AI unavailable' : 'AI service unavailable'}</b><p>{answer}</p></div>}<small className="bv-feature-disclaimer">AI outputs may be inaccurate; verify with qualified local specialists.</small></article>
          <Link href="/learn" className="bv-feature-card bv-learn-feature"><span className="bv-feature-icon"><AudioLines size={17}/></span><span className="bv-section-label">ECOSYSTEM LEARNING</span><h2>Listen, learn, take action.</h2><p>Short, accessible lessons on wetlands, biodiversity, watersheds and restoration.</p><span className="bv-feature-action">Explore EcoLearn <ArrowRight size={14}/></span></Link>
          <article className="bv-impact-card" id="impact"><div className="bv-impact-top"><span className="bv-section-label">COLLECTIVE EFFORT</span><span className="bv-impact-badge"><Sprout size={14}/> DEMO</span></div><h2>Action grows<br/>from observation.</h2><div className="bv-impact-number">09 <small>example projects</small></div><div className="bv-impact-meter"><span/></div><div className="bv-impact-foot"><span>Community restoration activity</span><span>Illustrative</span></div><Link href="/map">See field activity <ArrowRight size={14}/></Link></article>
        </section>
        <footer className="bv-footer" id="about"><span><Leaf size={15}/> BioValue RW <i>·</i> Turning Environmental Observations into Action</span><span>Demo data is illustrative. AI guidance is preliminary and needs human verification.</span></footer>
      </div>
    </main>
    {notice && <div className="bv-toast" role="status"><Check size={16}/>{notice}<button onClick={() => setNotice('')} aria-label="Dismiss"><X size={14}/></button></div>}
    {reportOpen && <div className="bv-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setReportOpen(false) }}><section className="bv-report-modal" role="dialog" aria-modal="true" aria-labelledby="report-title"><div className="bv-modal-header"><div><span className="bv-section-label">COMMUNITY OBSERVATION</span><h2 id="report-title">Share a field note</h2></div><button onClick={() => setReportOpen(false)} aria-label="Close form"><X size={18}/></button></div><p className="bv-modal-note">Use a general location. Avoid sharing personal details or precise residential addresses.</p><form onSubmit={submitReport}><label>Observation title<input required maxLength={100} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What did you observe?"/></label><div className="bv-form-row"><label>Issue category<select value={issue} onChange={(event) => setIssue(event.target.value)}><option>Water pollution</option><option>Waste accumulation</option><option>Forest degradation</option><option>Habitat disturbance</option><option>Soil erosion</option><option>Wetland degradation</option><option>Biodiversity observation</option><option>Restoration activity</option><option>Other observation</option></select></label><label>District / general area<input required maxLength={80} value={district} onChange={(event) => setDistrict(event.target.value)} placeholder="e.g. Huye"/></label></div><label>Description<textarea required minLength={12} maxLength={1000} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe what you saw, when, and relevant conditions." rows={4}/></label><label className="bv-consent"><input type="checkbox" required/><span>I understand this demo submission is session-only and will not be published or sent to authorities.</span></label><div className="bv-modal-actions"><button type="button" className="bv-cancel-button" onClick={() => setReportOpen(false)}>Cancel</button><button type="submit" className="bv-primary-button"><Send size={15}/> Add demo report</button></div></form></section></div>}
  </div>
}
