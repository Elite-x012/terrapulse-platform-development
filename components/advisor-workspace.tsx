'use client'

import { useMemo, useState } from 'react'
import { ArrowRight, BadgeAlert, ClipboardCheck, Compass, FileCheck2, Leaf, MapPin, ShieldAlert, Sparkles, Trees } from 'lucide-react'
import { AssistantChat } from '@/components/assistant-chat'
import { IntelligenceNav } from '@/components/intelligence-nav'
import { natureSites } from '@/lib/nature-data'

const exampleQuestions = [
  'What is the best business opportunity in this data?',
  'Which nature-positive business assumptions should I test first?',
  'What compliance questions should a wetland restoration project verify?',
]

export function AdvisorWorkspace() {
  const [idea, setIdea] = useState('')
  const [district, setDistrict] = useState('')
  const [activity, setActivity] = useState('')
  const context = useMemo(() => ({
    region: 'Rwanda',
    district: district.trim() || 'Not supplied',
    activity: activity.trim() || 'Not supplied',
    businessIdea: idea.trim() || 'Not supplied',
    sites: natureSites.map(({ name, habitat, recordings, index }) => ({ name, habitat, recordings, illustrativeAcousticActivityIndex: index })),
    evidenceStatus: 'No business plan, official permits, legal rules or independently checked field data are connected to this prototype.',
  }), [activity, district, idea])

  return <main className="intelligence-page">
    <IntelligenceNav />
    <section className="intel-hero advisor-hero"><span className="intel-kicker"><Sparkles size={14}/> GREENOVA OPPORTUNITY INTELLIGENCE</span><h1>Plan with nature.<br/><em>Decide with care.</em></h1><p>Explore a nature-positive business idea, pressure-test its assumptions, and surface potential regulatory questions to verify with official sources.</p><div className="advisor-scope"><span><Compass size={15}/>Opportunity analysis</span><span><ClipboardCheck size={15}/>Evidence gaps</span><span><ShieldAlert size={15}/>Compliance triage</span></div></section>
    <section className="intel-main advisor-layout"><div className="business-input-card"><div className="nature-eyebrow">01 · GIVE THE ANALYSIS CONTEXT</div><h2>What are you considering?</h2><p>More context helps the advisor suggest more useful questions. Keep private or sensitive details out.</p>
      <label htmlFor="business-idea">Business idea or environmental challenge</label><textarea id="business-idea" rows={5} maxLength={2000} value={idea} onChange={(event) => setIdea(event.target.value)} placeholder="For example: a community-run shade-coffee nursery serving growers near Musanze…" />
      <div className="advisor-input-row"><label>District (optional)<span className="sr-only">Where the idea would operate</span><input value={district} onChange={(event) => setDistrict(event.target.value)} maxLength={100} placeholder="e.g. Musanze" /></label><label>Activity (optional)<span className="sr-only">Type of business activity</span><input value={activity} onChange={(event) => setActivity(event.target.value)} maxLength={120} placeholder="e.g. nursery, ecotourism" /></label></div>
      <div className="business-context-banner"><MapPin size={15}/><span>Regional context: Rwanda. Add a district and activity to get more relevant prompts.</span></div>
      <div className="nature-eyebrow advisor-chat-kicker">02 · ASK GREENOVA AI</div>
      <AssistantChat mode="opportunity" context={context} suggestions={exampleQuestions} placeholder="Ask about feasibility, assumptions, risks or rules to verify…" />
    </div>
    <aside className="compliance-panel"><div className="compliance-head"><span><FileCheck2 size={20}/></span><div><span className="nature-eyebrow">CLEAR LIMITS</span><h2>How risk checks work</h2></div></div><p>BioValue RW can flag <strong>potential questions</strong>—it cannot determine that a government rule has been broken.</p><ul className="compliance-list"><li><BadgeAlert size={16}/><span><b>We look for issues to verify</b><small>Land use, permits, environmental reviews, water access and business registration may be relevant depending on the activity and site.</small></span></li><li><ShieldAlert size={16}/><span><b>No unsupported legal verdicts</b><small>This demo has no live feed of current laws, official permit records or your project documents.</small></span></li><li><Trees size={16}/><span><b>Evidence before conclusions</b><small>Ask the responsible Rwanda government office or qualified local counsel to check current rules for your exact location.</small></span></li></ul><div className="compliance-notice"><strong>Important</strong><p>AI-generated analysis can be wrong or incomplete. Do not treat it as legal, financial, investment or environmental-impact advice.</p></div><a className="official-source-link" href="https://www.gov.rw/" target="_blank" rel="noreferrer">Visit the Government of Rwanda website <ArrowRight size={14}/></a></aside></section>
    <footer className="intel-footer"><span>BioValue RW · Opportunity exploration prototype</span><span>Sample map context is illustrative · No law or market data is verified here</span></footer>
  </main>
}
