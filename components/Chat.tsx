// components/Chat.tsx
'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import MessageBubble from './MessageBubble'

type ChatMessage = {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
}

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hi! Ask me anything PTI-related. I’ll route your message and get back fast.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  const sessionId = useMemo(() => {
    if (typeof window === 'undefined') return 'server'
    const key = 'chatpti-session'
    let sid = localStorage.getItem(key)
    if (!sid) {
      sid = crypto.randomUUID()
      localStorage.setItem(key, sid)
    }
    return sid
  }, [])

  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const content = input.trim()
    if (!content || loading) return

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setLoading(true)

    try {
      ///////////////////////////////
        // POST to webhook URL
  // const response = await fetch('YOUR_N8N_WEBHOOK_URL/school-chat', {        
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({
  //     query: userMessage,
  //     sessionId: sessionId,
  //     userId: userId
  //   })
  // });
  ///////////////////////////////////
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          messages: [...messages, userMsg].map(({ role, content }) => ({ role, content })),
        }),
      });

      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`)
      }

      const data = await res.json()
      const replyText = typeof data?.response === 'string'
        ? data.response
        : (data?.data?.response ?? 'Sorry, I couldn’t parse the response.')

      const aiMsg: ChatMessage = { id: crypto.randomUUID(), role: 'assistant', content: replyText }
      setMessages((m) => [...m, aiMsg])
    } catch {
      const aiMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'There was a problem reaching the server. Please try again.',
      }
      setMessages((m) => [...m, aiMsg])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="chat" className="mt-6">
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Intro Text + Image */}
<div className="relative w-full h-full">
  <div className="card bg-base-200 shadow-xl overflow-hidden h-full">
    {/* Background Image */}
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: "url('/chat.png')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/80 bg-opacity-60"></div>
    </div>

    {/* Text Content */}
    <div className="relative z-10 p-6 text-base-content text-white">
      <h2 className="text-3xl font-semibold">Chat-PTI Features</h2>
      <p className="mt-2 font-semibold">
        This application is a dynamic, AI chat-based interface that connects The Petroleum Training Institute community to a powerful custom AI database. Designed for flexibility and scalability, it enables seamless communication and quick information gathering.
      </p>
      <ul className="list-disc pl-6 mt-4 space-y-1 font-semibold">
        <li>Real time AI powered response</li>
        <li>Educational and Productivity assistant</li>
        <li>Chat-driven triggers for business logic</li>
      </ul>
    </div>
  </div>
</div>

        {/* Right Column: Chat Card */}
        <div className="card bg-base-200 shadow-xl">
          <div className="card-body">
            <div
              ref={boxRef}
              className="h-80 overflow-y-auto space-y-4 pr-2"
            >
              {messages.map((m) => (
                <MessageBubble key={m.id} role={m.role} content={m.content} />
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-sm opacity-70">
                  <span className="loading loading-spinner loading-sm"></span>
                  Thinking…
                </div>
              )}
            </div>

            <form onSubmit={onSubmit} className="mt-4">
              <div className="join w-full">
                <input
                  className="input text-white input-bordered join-item w-full"
                  type="text"
                  placeholder="Type your message…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                />
                <button
                  className="btn btn-primary join-item"
                  type="submit"
                  disabled={loading}
                  aria-label="Send"
                >
                  {loading ? (
                    <span className="loading loading-spinner loading-sm"></span>
                  ) : (
                    'Send'
                  )}
                </button>
              </div>
            </form>

            <div className="mt-2 text-xs opacity-70">
              Press Enter to send. Messages are proxied through the server.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}