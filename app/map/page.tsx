import type { Metadata } from 'next'
import { AudioLines, Info, MapPin, Trees } from 'lucide-react'
import { IntelligenceNav } from '@/components/intelligence-nav'
import { NatureMapFrame } from '@/components/nature-map-frame'

export const metadata: Metadata = {
  title: 'Ecosystem Map | BioValue RW',
  description: 'Explore illustrative habitat and nature observation points across Rwanda, with clear context about what sample data can and cannot tell us.',
}

export default function MapPage() {
  return <main className="intelligence-page">
    <IntelligenceNav />
    <section className="intel-hero map-hero"><span className="intel-kicker"><MapPin size={14}/> FIELD NOTES · RWANDA</span><h1>Nature, <em>in place.</em></h1><p>Explore sample forest, farm, wetland and school-garden sites. Each point opens local habitat context and possible sounds to learn about.</p><div className="map-hero-facts"><span><Trees size={15}/> 8 example sites</span><span><AudioLines size={15}/> Sample observations</span><span><Info size={15}/> Not a verified survey</span></div></section>
    <div className="intel-main"><NatureMapFrame /></div>
    <section className="map-method"><div><span className="nature-eyebrow">HOW TO READ THIS MAP</span><h2>Signals, not a census.</h2></div><p>The acoustic activity index is an illustrative listening-activity measure, not a biodiversity score. Fewer detections do not mean less life: rain, noise, season, time of day and recording effort all affect what can be heard. Sample locations are approximate and are not verified community submissions.</p></section>
    <footer className="intel-footer"><span>BioValue RW · Rwanda ecosystem intelligence demo</span><span>Map tiles © OpenStreetMap contributors · Sample data is illustrative</span></footer>
  </main>
}
