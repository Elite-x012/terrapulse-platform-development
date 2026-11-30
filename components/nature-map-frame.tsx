'use client'

import dynamic from 'next/dynamic'

const NatureMap = dynamic(() => import('@/components/nature-map').then((module) => module.NatureMap), {
  ssr: false,
  loading: () => <div className="map-loading" role="status">Preparing the interactive field map…</div>,
})

export function NatureMapFrame() {
  return <NatureMap />
}
