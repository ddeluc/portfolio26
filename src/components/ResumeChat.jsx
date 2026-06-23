import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MessageSquare, X } from 'lucide-react'

const WELCOME = {
  role: 'assistant',
  content: "Hi! I'm Dante's portfolio assistant. Ask me anything about his experience, skills, or projects.",
}

function TypingDots() {
  return (
    <div style={{ display: 'flex', gap: '4px', alignItems: 'center', padding: '0.1rem 0' }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          style={{
            display: 'block',
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: 'var(--color-muted)',
          }}
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  )
}

export function ResumeChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const textareaRef = useRef(null)

  useEffect(() => {
    if (isOpen) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading, isOpen])

  async function send() {
    const text = input.trim()
    if (!text || loading) return
    setInput('')

    const userMsg = { role: 'user', content: text }
    const history = [...messages.filter((m) => m !== WELCOME), userMsg]
    setMessages((prev) => [...prev, userMsg])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      const data = await res.json()
      setMessages((prev) => [...prev, { role: 'assistant', content: data.content }])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <div>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen((o) => !o)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.6rem 1.1rem',
          background: 'var(--color-accent-dim)',
          border: '1px solid rgba(99,102,241,0.3)',
          borderRadius: 'var(--radius)',
          color: 'var(--color-accent-hover)',
          fontSize: '0.875rem',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'background var(--transition), border-color var(--transition)',
          fontFamily: 'var(--font-sans)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(99,102,241,0.2)'
          e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'var(--color-accent-dim)'
          e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'
        }}
      >
        {isOpen ? <X size={15} /> : <MessageSquare size={15} />}
        {isOpen ? 'Close assistant' : 'Ask about my experience'}
      </button>

      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                marginTop: '1rem',
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
              }}
            >
              {/* Message list */}
              <div
                style={{
                  height: '340px',
                  overflowY: 'auto',
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    }}
                  >
                    <div
                      style={{
                        maxWidth: '78%',
                        padding: '0.6rem 0.9rem',
                        borderRadius: msg.role === 'user' ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
                        background: msg.role === 'user' ? 'var(--color-accent-dim)' : 'var(--color-bg)',
                        border: msg.role === 'user'
                          ? '1px solid rgba(99,102,241,0.25)'
                          : '1px solid var(--color-border)',
                        color: msg.role === 'user' ? 'var(--color-accent-hover)' : 'var(--color-muted-light)',
                        fontSize: '0.875rem',
                        lineHeight: 1.6,
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <div
                      style={{
                        padding: '0.6rem 0.9rem',
                        borderRadius: '12px 12px 12px 2px',
                        background: 'var(--color-bg)',
                        border: '1px solid var(--color-border)',
                      }}
                    >
                      <TypingDots />
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Input row */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  padding: '0.875rem 1.25rem',
                  borderTop: '1px solid var(--color-border)',
                  background: 'var(--color-bg)',
                }}
              >
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Ask about skills, experience, or projects…"
                  rows={1}
                  style={{
                    flex: 1,
                    resize: 'none',
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: 'var(--color-text)',
                    fontSize: '0.875rem',
                    lineHeight: 1.6,
                    fontFamily: 'var(--font-sans)',
                    paddingTop: '0.15rem',
                  }}
                />
                <button
                  onClick={send}
                  disabled={!input.trim() || loading}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '34px',
                    height: '34px',
                    flexShrink: 0,
                    borderRadius: 'var(--radius-sm)',
                    background: input.trim() && !loading ? 'var(--color-accent)' : 'var(--color-surface)',
                    border: '1px solid',
                    borderColor: input.trim() && !loading ? 'var(--color-accent)' : 'var(--color-border)',
                    color: input.trim() && !loading ? '#fff' : 'var(--color-muted)',
                    cursor: input.trim() && !loading ? 'pointer' : 'default',
                    transition: 'background var(--transition), border-color var(--transition)',
                  }}
                  aria-label="Send"
                >
                  <Send size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
