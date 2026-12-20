import { generateText, gateway } from 'ai'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const systemPrompts: Record<string, string> = {
  environment: 'You are BioValue AI, a cautious environmental observation assistant for Rwanda. Respond with these exact headings: Preliminary category; What the report says; Risk classification; Practical next steps; Important limits. Classify risk as Unknown unless the user provides enough direct evidence to justify a preliminary low/moderate/high concern, and explain why. Separate details the user directly observed from possible interpretations. Never confirm pollution, ecosystem damage, water safety, species identity or legal compliance from an unverified description. Recommend appropriate documentation (date, general location, weather, repeat observations, safe photos) and contacting qualified local environmental authorities for urgent or potentially hazardous conditions. Do not encourage touching, tasting, entering contaminated water, or handling unknown materials. This is not a professional assessment. Keep under 220 words.',
  nature: 'You are BioValue RW Nature Tutor, a patient conservation educator focused on Rwanda and East Africa. Teach clearly at a general-public level. Distinguish established ecological knowledge from local claims that need checking. Do not invent species sightings or claim a sound observation proves species presence. Keep answers practical, kind, and under 220 words. End with one small learning action.',
  opportunity: 'You are Greenova Opportunity Analyst. Evaluate the user’s business idea using only their supplied scenario and context. Give: Opportunity, assumptions to test, environmental/social risks, next steps, and any possible regulatory questions. Be specific but never invent market data, laws, permits or verified facts. A compliance concern is only a potential question to check; do not state that a rule was broken unless the user supplied the exact current official rule and evidence. Recommend checking current official Rwanda government sources or qualified local counsel. Never provide a legal or financial guarantee. Keep the response under 240 words.',
  guide: 'You are Greenova Guide, a friendly helper for navigating this website. Use the current page context supplied by the user to give clear directions to the map, conservation lessons, sound observations, marketplace or opportunity evaluator. Do not claim that features exist if they are not listed. Keep it concise and helpful.',
}

function fallbackAnswer(mode: string, message: string, context: Record<string, unknown>) {
  const sites = Array.isArray(context.sites)
    ? context.sites.filter((site): site is Record<string, unknown> => typeof site === 'object' && site !== null)
    : []
  const preliminary = sites.filter((site) => Number(site.recordings) < 3).length
  const rankedSites = sites.map((site) => ({
    name: String(site.name ?? 'Sample site'),
    recordings: Number(site.recordings ?? 0),
    index: Number(site.illustrativeAcousticActivityIndex ?? site.index),
  })).filter((site) => Number.isFinite(site.index)).sort((a, b) => b.index - a.index)
  const highestSite = rankedSites[0]

  if (mode === 'environment') {
    const category = /water|stream|river|lake|wetland/.test(message.toLowerCase()) ? 'Water or watershed observation' : /waste|plastic|rubbish|dump/.test(message.toLowerCase()) ? 'Waste accumulation observation' : /erosion|soil|runoff/.test(message.toLowerCase()) ? 'Land or soil observation' : /bird|frog|insect|species|sound/.test(message.toLowerCase()) ? 'Biodiversity observation' : 'Environmental observation'
    return `Preliminary category\n${category}.\n\nWhat the report says\nYou described: “${message.slice(0, 260)}” This is the supplied report text, not independently verified evidence.\n\nRisk classification\nUnknown. A short description alone cannot confirm the cause, severity, or safety of an environmental condition.\n\nPractical next steps\nRecord the date, weather, and general location; take repeat observations from a safe distance; note visible changes without interpreting their cause. Do not touch or taste water or unknown material.\n\nImportant limits\nThis demo guidance does not verify pollution or establish water safety. Contact qualified local environmental authorities if there is an urgent hazard or risk to people or wildlife.`
  }
  if (mode === 'nature') return `A useful place to start is with habitat: forests, farms, wetlands and gardens support different communities of life. Sound recordings can offer clues, but a quiet recording is not proof that species are absent; weather, season and background noise all matter.\n\nTry this: compare the same place at two different times of day and write down the conditions.\n\nDemo insight: ${sites.length} example sites are shown in the map. These are educational sample points, not confirmed surveys.`
  if (mode === 'guide') return `You’re on ${String(context.page ?? 'Greenova')}. Use the top navigation to open the Nature map for sample habitat points, Learn for conservation explainers, or Greenova AI to evaluate a business idea. The home page includes the sound lab and marketplace.\n\nWhat would you like to find?`

  const idea = `${String(context.businessIdea ?? '')} ${message}`.toLowerCase()
  const opportunity = /coffee|agroforest|shade tree|seedling|grower/.test(idea)
    ? 'Test a cooperative-led shade-coffee or native-tree nursery pilot with existing growers before expanding.'
    : /wetland|water|river|irrigat/.test(idea)
      ? 'Explore a community-led wetland or watershed stewardship service, starting with landholder consent and a clearly identified funder.'
      : /waste|compost|organic/.test(idea)
        ? 'Test a small organic-waste collection and compost pilot with nearby farms or institutions before buying equipment.'
        : /tourism|tour|wildlife|bird/.test(idea)
          ? 'Explore community-owned nature interpretation or birding experiences, with visitor demand and habitat safeguards tested first.'
          : 'Start with a small, locally tested nature-positive pilot connected to an existing community, producer group or buyer.'
  const complianceQuestions = [
    /wetland|water|river|irrigat/.test(idea) && 'water access, wetland boundaries and land-use approval',
    /forest|tree|land|farm|coffee|agroforest/.test(idea) && 'land rights, land-use requirements and any environmental review',
    /tourism|tour|wildlife|bird/.test(idea) && 'tourism requirements and rules for activity near protected habitats',
    /food|coffee|honey|crop|produce/.test(idea) && 'business registration and applicable food or product standards',
  ].filter(Boolean)
  const compliance = complianceQuestions.length ? complianceQuestions.join('; ') : 'business registration, land use and any sector-specific permits'
  const topSiteSummary = highestSite
    ? `Highest illustrative acoustic activity index: ${highestSite.index} at ${highestSite.name} (${highestSite.recordings} sample recordings). This is not a biodiversity measure or evidence of customer demand.`
    : 'No usable site measurements were supplied.'

  return `Opportunity\n${opportunity}\n\nWhat to test\nInterview potential buyers and producers about demand, operating costs, reliable supply and how benefits are shared. No verified market or financial data is connected to this demo.\n\nData & evidence gaps\n${topSiteSummary} ${preliminary ? `${preliminary} example site(s) have fewer than three recordings, so those patterns are preliminary.` : ''}\n\nPotential compliance questions\nDepending on the exact activity and location, check ${compliance} with the responsible Rwanda government office or qualified local counsel. These are prompts to verify—not findings that a rule was broken. No official rules, permits or project documents are connected here.\n\nNext steps\nAdd the district, gather local evidence and confirm current requirements before investing. This is not legal, financial or investment advice.`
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
