import { generateText, gateway } from 'ai'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const systemPrompts: Record<string, string> = {
  nature: 'You are Greenova Nature Tutor, a patient conservation educator focused on Rwanda and East Africa. Teach clearly at a general-public level. Distinguish established ecological knowledge from local claims that need checking. Do not invent species sightings or claim a sound observation proves species presence. Keep answers practical, kind, and under 220 words. End with one small learning action.',
  opportunity: 'You are Greenova Opportunity Analyst. Evaluate the user’s business idea using only their supplied scenario and context. Give: Opportunity, assumptions to test, environmental/social risks, next steps, and any possible regulatory questions. Be specific but never invent market data, laws, permits or verified facts. A compliance concern is only a potential question to check; do not state that a rule was broken unless the user supplied the exact current official rule and evidence. Recommend checking current official Rwanda government sources or qualified local counsel. Never provide a legal or financial guarantee. Keep the response under 240 words.',
  guide: 'You are Greenova Guide, a friendly helper for navigating this website. Use the current page context supplied by the user to give clear directions to the map, conservation lessons, sound observations, marketplace or opportunity evaluator. Do not claim that features exist if they are not listed. Keep it concise and helpful.',
}

function fallbackAnswer(mode: string, message: string, context: Record<string, unknown>) {
  const sampleCount = Array.isArray(context.sites) ? context.sites.length : 0
  const preliminary = Array.isArray(context.sites)
    ? context.sites.filter((site) => typeof site === 'object' && site !== null && 'recordings' in site && Number(site.recordings) < 3).length
    : 0

  if (mode === 'nature') return `A useful place to start is with habitat: forests, farms, wetlands and gardens support different communities of life. Sound recordings can offer clues, but a quiet recording is not proof that species are absent; weather, season and background noise all matter.\n\nTry this: compare the same place at two different times of day and write down the conditions.\n\nDemo insight: ${sampleCount} example sites are shown in the map. These are educational sample points, not confirmed surveys.`
  if (mode === 'guide') return `You’re on ${String(context.page ?? 'Greenova')}. Use the top navigation to open the Nature map for sample habitat points, Learn for conservation explainers, or Greenova AI to evaluate a business idea. The home page includes the sound lab and marketplace.\n\nWhat would you like to find?`
  return `Opportunity\nStart with a small, locally tested nature-positive pilot connected to an existing community, producer group or buyer rather than investing in infrastructure first.\n\nAssumptions to test\nValidate buyer demand, operating costs, reliable supply and who benefits with local interviews. This demo does not include verified market or financial data.\n\nRisks & compliance questions\n${preliminary ? `${preliminary} example map site(s) have fewer than three sample recordings, so their activity patterns are preliminary. ` : ''}Your scenario (“${message.slice(0, 120)}”) may involve land use, environmental assessment, business registration or sector permits depending on the activity and location. These are questions to investigate—not confirmed violations.\n\nNext steps\nDescribe the district and activity, list the evidence you have, then check current requirements with the responsible Rwanda government office or qualified local counsel. No legal or financial conclusion can be made from this demo.`
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Send a valid JSON request.' }, { status: 400 })
  }

  if (!body || typeof body !== 'object') return NextResponse.json({ error: 'Request must be an object.' }, { status: 400 })
  const { mode, message, context } = body as { mode?: unknown; message?: unknown; context?: unknown }
  if (typeof mode !== 'string' || !Object.hasOwn(systemPrompts, mode)) return NextResponse.json({ error: 'Choose a supported assistant.' }, { status: 400 })
  if (typeof message !== 'string' || !message.trim() || message.length > 2000) return NextResponse.json({ error: 'Your question must be between 1 and 2,000 characters.' }, { status: 400 })
  const safeContext = context && typeof context === 'object' ? context as Record<string, unknown> : {}
  const contextText = JSON.stringify(safeContext).slice(0, 8000)

  try {
    const result = await generateText({
      model: gateway('google/gemini-3.5-flash'),
      system: systemPrompts[mode],
      prompt: `User question: ${message.trim()}\n\nCurrent app context (unverified demo data): ${contextText}`,
      maxOutputTokens: 450,
    })
    return NextResponse.json({ answer: result.text, source: 'ai' })
  } catch {
    return NextResponse.json({ answer: fallbackAnswer(mode, message.trim(), safeContext), source: 'demo' })
  }
}
