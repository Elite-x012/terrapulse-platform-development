'use client'

import 'leaflet/dist/leaflet.css'
import { useMemo, useState } from 'react'
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import { ArrowUpRight, AudioLines, MapPin, ShieldCheck, Trees } from 'lucide-react'
import { natureSites, type NatureSite } from '@/lib/nature-data'

const filters = ['All habitats', 'Forest', 'Farm', 'Wetland', 'School']

function category(habitat: string) {
  if (/forest|montane|rainforest/i.test(habitat)) return 'Forest'
  if (/farm|agroforestry/i.test(habitat)) return 'Farm'
  if (/wetland/i.test(habitat)) return 'Wetland'
  return 'School'
}

export function NatureMap() {
  const [filter, setFilter] = useState('All habitats')
  const [selected, setSelected] = useState<NatureSite>(natureSites[0])
  const sites = useMemo(() => filter === 'All habitats' ? natureSites : natureSites.filter((site) => category(site.habitat) === filter), [filter])
  const color = (site: NatureSite) => site.id === selected.id ? '#c59848' : site.recordings < 3 ? '#88978c' : '#26714f'

  return <div className="nature-map-layout">
    <section className="map-card" aria-label="Map of nature observation examples across Rwanda">
      <div className="map-card-top"><div><span className="nature-eyebrow">RWANDA · SAMPLE SITES</span><h2>Field points across the landscape</h2></div><span className="map-demo-pill"><span /> Illustrative</span></div>
      <div className="map-filter-row" aria-label="Filter map sites">
        {filters.map((item) => <button key={item} type="button" onClick={() => { setFilter(item); const firstMatch = item === 'All habitats' ? natureSites[0] : natureSites.find((site) => category(site.habitat) === item); if (firstMatch) setSelected(firstMatch) }} className={filter === item ? 'map-filter active' : 'map-filter'} aria-pressed={filter === item}>{item}</button>)}
      </div>
      <div className="leaflet-frame">
        <MapContainer center={[-2.05, 29.85]} zoom={8} scrollWheelZoom={false} className="leaflet-map" aria-label="Interactive map of example nature observation locations in Rwanda">
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {sites.map((site) => <CircleMarker key={site.id} center={site.coordinates} radius={7 + site.index / 14} pathOptions={{ color: color(site), fillColor: color(site), fillOpacity: site.recordings < 3 ? 0.38 : 0.76, opacity: site.recordings < 3 ? 0.48 : 1, weight: selected.id === site.id ? 3 : 1.5, dashArray: site.recordings < 3 ? '4 4' : undefined }} eventHandlers={{ click: () => setSelected(site) }}>
            <Popup><strong>{site.name}</strong><br />{site.habitat}<br />{site.recordings < 3 ? 'Preliminary · ' : ''}{site.recordings} sample recordings</Popup>
          </CircleMarker>)}
        </MapContainer>
        <div className="map-key"><span><i className="key-green"/> Observation site</span><span><i className="key-outline"/> Preliminary (&lt;3 recordings)</span></div>
      </div>
      <div className="map-accessible-list" aria-label="Select a sample site">{sites.map((site) => <button type="button" key={site.id} aria-pressed={selected.id === site.id} onClick={() => setSelected(site)}>{site.name}<span>{site.recordings < 3 ? 'Preliminary' : `${site.recordings} samples`}</span></button>)}</div>
      <p className="map-disclaimer"><MapPin size={14} /> Sample habitat locations only. Markers are approximate, not verified community observations or a census.</p>
    </section>
    <aside className="site-detail-card" aria-live="polite">
      <div className="site-detail-cover"><Trees size={27} /><span>{category(selected.habitat).toUpperCase()}</span><b>{selected.district}</b></div>
      <div className="site-detail-body"><span className="nature-eyebrow">SELECTED SAMPLE SITE</span><h2>{selected.name}</h2><p>{selected.note}</p>
        <div className="site-metrics"><div><strong>{selected.index}</strong><span>Acoustic activity index</span></div><div><strong>{selected.recordings}</strong><span>Sample recordings</span></div></div>
        {selected.recordings < 3 && <div className="preliminary-note"><ShieldCheck size={15} /><span><b>Preliminary</b> · fewer than 3 recordings; patterns are not conclusive.</span></div>}
        <h3>Possible sounds to learn about</h3><ul className="species-list">{selected.species.map((species) => <li key={species}><AudioLines size={14} />{species}<span>sample</span></li>)}</ul>
        <a className="map-learn-link" href="/learn">Learn how to interpret observations <ArrowUpRight size={14}/></a>
      </div>
    </aside>
  </div>
}
