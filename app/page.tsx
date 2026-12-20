import type { Metadata } from 'next'
import { BiovalueDashboard } from '@/components/biovalue-dashboard'

export const metadata: Metadata = {
  title: 'BioValue RW | Environmental Intelligence',
  description: 'Turn environmental observations into action with community reporting, ecosystem learning and conservation intelligence for Rwanda.',
}

export default function HomePage() {
  return <BiovalueDashboard />
}
