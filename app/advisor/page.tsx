import type { Metadata } from 'next'
import { AdvisorWorkspace } from '@/components/advisor-workspace'

export const metadata: Metadata = {
  title: 'Opportunity & Compliance Advisor | Greenova',
  description: 'Explore nature-positive business ideas, test assumptions and identify compliance questions to verify with official Rwanda sources.',
}

export default function AdvisorPage() {
  return <AdvisorWorkspace />
}
