import type { Metadata } from 'next'
import { ArrowRight, AudioLines, BookOpen, Droplets, Leaf, Sprout, Trees } from 'lucide-react'
import { AssistantChat } from '@/components/assistant-chat'
import { IntelligenceNav } from '@/components/intelligence-nav'
import { conservationLessons } from '@/lib/nature-data'

export const metadata: Metadata = {
  title: 'Learn About Conservation | Greenova',
  description: 'Explore practical conservation explainers and ask Greenova Nature Tutor about forests, farms, wetlands and wildlife in Rwanda.',
}

const lessonIcons = [Trees, Sprout, AudioLines, Droplets, Leaf]

export default function LearnPage() {
  return <main className="intelligence-page">
    <IntelligenceNav />
    <section className="intel-hero learn-hero"><span className="intel-kicker"><BookOpen size={14}/> NATURE LEARNING · RWANDA & EAST AFRICA</span><h1>Get to know the<br/><em>living world.</em></h1><p>Short, practical explainers for curious people, growers, schools and nature stewards—paired with a conservation tutor for your questions.</p><div className="learn-values"><span><i/>Grounded in local context</span><span><i/>Careful about uncertainty</span><span><i/>Small actions welcome</span></div></section>
    <section className="intel-main learn-layout"><div className="lesson-column"><div className="section-intro"><div><span className="nature-eyebrow">FIELD GUIDE · 5 SHORT READS</span><h2>Start with what&apos;s around you.</h2></div><p>Use these as conversation starters. Local experience and site conditions matter.</p></div>
      <div className="lesson-list">{conservationLessons.map((lesson, index) => { const Icon = lessonIcons[index]; return <article className="lesson-card" key={lesson.title}><div className="lesson-icon"><Icon size={19}/></div><div className="lesson-copy"><span>{lesson.topic}</span><h3>{lesson.title}</h3><p>{lesson.text}</p><div className="lesson-action"><ArrowRight size={14}/><b>Try this:</b> {lesson.action}</div></div></article> })}</div>
      <div className="nature-note"><span><Leaf size={17}/></span><p><strong>Conservation is shared work.</strong> Respect land access, community consent and local knowledge. Never record or publish sensitive species or people&apos;s voices without permission.</p></div>
    </div><aside className="tutor-column"><div className="tutor-intro"><span className="nature-eyebrow">ASK, EXPLORE, LEARN</span><h2>Your Nature Tutor</h2><p>Ask a question or choose a starting point. Answers are educational, not a substitute for local expert guidance.</p></div><AssistantChat mode="nature" context={{ region: 'Rwanda and East Africa', lessons: conservationLessons.map(({ title, topic }) => ({ title, topic })) }} suggestions={['Why are forests important?', 'How do shade trees help a farm?', 'What affects a bird sound recording?']} /></aside></section>
    <footer className="intel-footer"><span>Greenova · Learn with care</span><span>Educational content · Verify local ecological and land-use details</span></footer>
  </main>
}
