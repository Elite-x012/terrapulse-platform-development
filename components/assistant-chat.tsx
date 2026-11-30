'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Bot, Leaf, LoaderCircle, Send } from 'lucide-react'

type Mode = 'nature' | 'opportunity' | 'guide'
type Message = { role: 'user' | 'assistant'; text: string; source?: string }

export function AssistantChat({ mode, context, suggestions = [], placeholder = 'Ask a question…' }: { mode: Mode; context?: Record<string, unknown>; suggestions?: string[]; placeholder?: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(text: string) {
    const question = text.trim()
    if (!question || loading) return
    setMessages((current) => [...current, { role: 'user', text: question }])
    setInput('')
    setLoading(true)
    try {
      const response = await fetch('/api/guide', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode, message: question, context: context ?? {} }) })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error ?? 'The assistant could not answer right now.')
      setMessages((current) => [...current, { role: 'assistant', text: result.answer, source: result.source }])
    } catch (error) {
      setMessages((current) => [...current, { role: 'assistant', text: error instanceof Error ? error.message : 'Please try again in a moment.', source: 'demo' }])
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void submit(input)
  }

  return <section className="assistant-panel" aria-label="BioValue RW assistant">
    <div className="assistant-panel-head"><span className="assistant-avatar"><Bot size={19}/></span><div><strong>{mode === 'nature' ? 'Nature Tutor' : mode === 'opportunity' ? 'Opportunity & Risk Evaluator' : 'BioValue RW Guide'}</strong><small>{mode === 'nature' ? 'Conservation learning, grounded in local context' : mode === 'opportunity' ? 'Business ideas, evidence gaps and compliance questions' : 'Help finding your way around the site'}</small></div><span className="assistant-status"><i/> READY</span></div>
    <div className="assistant-conversation" aria-live="polite">
      {messages.length === 0 ? <div className="assistant-empty"><span><Leaf size={18}/></span><p>{mode === 'nature' ? 'Ask about forests, farms, wetlands, wildlife or how to take a careful nature observation.' : mode === 'opportunity' ? 'Describe a business idea, where it would operate, and what evidence you have. I’ll help you identify assumptions and questions to verify.' : 'Ask where to find a feature or how to use BioValue RW.'}</p>{suggestions.length > 0 && <div className="assistant-suggestions">{suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => void submit(suggestion)}>{suggestion}<ArrowRight size={13}/></button>)}</div>}</div> : messages.map((message, index) => <div key={`${message.role}-${index}`} className={`assistant-message ${message.role}`}><span className="message-avatar">{message.role === 'assistant' ? <Leaf size={13}/> : 'You'}</span><div><p>{message.text}</p>{message.role === 'assistant' && <small>{message.source === 'ai' ? 'AI-generated analysis · Verify before acting' : 'Demo guidance · Verify before acting'}</small>}</div></div>)}
      {loading && <div className="assistant-thinking" role="status"><LoaderCircle size={15}/> Thinking through your question…</div>}
    </div>
    <form className="assistant-compose" onSubmit={handleSubmit}><label className="sr-only" htmlFor={`assistant-input-${mode}`}>Your question</label><textarea id={`assistant-input-${mode}`} rows={2} maxLength={2000} value={input} onChange={(event) => setInput(event.target.value)} placeholder={placeholder} /><button aria-label="Send question" type="submit" disabled={!input.trim() || loading}><Send size={17}/></button></form>
    <p className="assistant-caveat">AI-generated guidance can be incomplete. Verify important information with local experts and official sources.</p>
  </section>
}
