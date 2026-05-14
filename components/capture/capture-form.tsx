'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useEntriesStore } from '@/lib/stores/entries'

const PLACEHOLDERS = [
  'Write anything on your mind...',
  'How do you feel about your goals today?',
  'What are you avoiding?',
  'Log your progress today...',
]

type DetectedPillar = {
  id: string | null
  key: string
  color: string
  icon: string
  label: string
}

export function CaptureForm() {
  const [text, setText] = useState('')
  const [detectedPillar, setDetectedPillar] = useState<DetectedPillar | null>(null)
  const [detectedType, setDetectedType] = useState<string | null>(null)
  const [detectedInsight, setDetectedInsight] = useState<string | null>(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [placeholderIdx, setPlaceholderIdx] = useState(0)

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { addEntry, analyzeContent } = useEntriesStore()

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIdx((i) => (i + 1) % PLACEHOLDERS.length)
    }, 3800)
    return () => clearInterval(interval)
  }, [])

  const clearDetected = () => {
    setDetectedPillar(null)
    setDetectedType(null)
    setDetectedInsight(null)
  }

  const runAnalyze = useCallback(
    async (value: string) => {
      if (value.length < 12) return
      setAnalyzing(true)
      try {
        const result = await analyzeContent(value)
        if (result) {
          setDetectedPillar({
            id: result.pillarId,
            key: result.pillarKey,
            color: getPillarColor(result.pillarKey),
            icon: getPillarIcon(result.pillarKey),
            label: result.pillarKey,
          })
          setDetectedType(result.entryType)
          setDetectedInsight(result.insight)
        }
      } finally {
        setAnalyzing(false)
      }
    },
    [analyzeContent]
  )

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setText(value)
    clearDetected()
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => runAnalyze(value), 800)
  }

  const handleSubmit = async () => {
    if (!text.trim() || submitting || submitted) return
    setSubmitting(true)
    try {
      await addEntry({
        content: text,
        pillarId: detectedPillar?.key,
        entryType: detectedType,
        aiInsight: detectedInsight,
        aiTags: [],
      })
      setSubmitted(true)
      setTimeout(() => {
        setText('')
        clearDetected()
        setSubmitted(false)
      }, 1600)
    } finally {
      setSubmitting(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      handleSubmit()
    }
  }

  const accentColor = detectedPillar?.color ?? null
  const hasText = text.trim().length > 0

  const buttonStyle: React.CSSProperties = submitted
    ? { backgroundColor: '#1E2E1E', color: '#6B9F6B' }
    : hasText
    ? { backgroundColor: accentColor ?? '#E8D5B7', color: '#0F0E0C' }
    : { backgroundColor: '#1A1A18', color: '#333' }

  return (
    <div>
      <div
        style={{
          borderRadius: '16px',
          border: '1px solid #1E1C1A',
          backgroundColor: '#141210',
          overflow: 'hidden',
        }}
      >
        {/* Top accent */}
        <div
          style={{
            height: '2px',
            backgroundColor: accentColor ?? 'transparent',
            transition: 'background-color 0.4s',
          }}
        />

        {/* Textarea */}
        <textarea
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={PLACEHOLDERS[placeholderIdx]}
          rows={6}
          style={{
            width: '100%',
            minHeight: '150px',
            backgroundColor: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#E8E4DC',
            fontFamily: 'Georgia, serif',
            fontSize: '16px',
            lineHeight: '1.75',
            padding: '20px 20px 12px',
            caretColor: '#E8D5B7',
            resize: 'none',
            boxSizing: 'border-box',
          }}
        />

        {/* AI insight */}
        {detectedInsight && (
          <div
            style={{
              padding: '0 20px 12px',
              fontStyle: 'italic',
              fontSize: '13px',
              color: accentColor ?? '#E8D5B7',
              transition: 'color 0.3s',
            }}
          >
            {detectedInsight}
          </div>
        )}

        {/* Bottom bar */}
        <div
          style={{
            borderTop: '1px solid #1E1C1A',
            padding: '10px 20px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          {/* Left: tags */}
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center', minHeight: '24px' }}>
            {analyzing && (
              <span style={{ fontSize: '11px', color: '#4A4845' }}>analyzing...</span>
            )}
            {!analyzing && detectedPillar && (
              <Tag color={detectedPillar.color}>
                {detectedPillar.icon} {detectedPillar.label}
              </Tag>
            )}
            {!analyzing && detectedType && (
              <Tag color="#3A3835">{detectedType}</Tag>
            )}
          </div>

          {/* Right: submit */}
          <button
            onClick={handleSubmit}
            disabled={!hasText || submitting}
            style={{
              ...buttonStyle,
              border: 'none',
              borderRadius: '8px',
              padding: '7px 16px',
              fontSize: '13px',
              fontFamily: 'Georgia, serif',
              cursor: hasText && !submitting ? 'pointer' : 'default',
              opacity: submitting ? 0.6 : 1,
              transition: 'background-color 0.3s, color 0.3s',
              whiteSpace: 'nowrap',
            }}
          >
            {submitted ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      <div style={{ marginTop: '8px', fontSize: '11px', color: '#2A2826', textAlign: 'center' }}>
        Cmd+Enter to save quickly
      </div>
    </div>
  )
}

function Tag({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span
      style={{
        fontSize: '11px',
        color,
        border: `1px solid ${color}33`,
        borderRadius: '4px',
        padding: '2px 7px',
        fontFamily: 'Georgia, serif',
      }}
    >
      {children}
    </span>
  )
}

function getPillarColor(key: string): string {
  const map: Record<string, string> = {
    work: '#E8D5B7',
    growth: '#93C5D4',
    health: '#88C9A0',
    relation: '#D4849C',
    finance: '#B49DCC',
  }
  return map[key] ?? '#E8D5B7'
}

function getPillarIcon(key: string): string {
  const map: Record<string, string> = {
    work: '✦',
    growth: '◈',
    health: '○',
    relation: '◇',
    finance: '▲',
  }
  return map[key] ?? '◈'
}
