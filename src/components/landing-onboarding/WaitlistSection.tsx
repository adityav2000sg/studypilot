'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'

/* ─── Types ─── */

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

/* ─── Constants ─── */

// Launch date: March 9, 2026 at 09:00 UTC
const LAUNCH_DATE = new Date('2026-03-09T09:00:00Z')
const BASE_COUNT = 2847   // Starting member count shown on load
const COUNT_TARGET = 3241 // Animates up to this number

/* ─── Countdown ─── */

function useCountdown(target: Date): TimeLeft {
  const calc = (): TimeLeft => {
    const diff = Math.max(0, target.getTime() - Date.now())
    return {
      days: Math.floor(diff / 86_400_000),
      hours: Math.floor((diff % 86_400_000) / 3_600_000),
      minutes: Math.floor((diff % 3_600_000) / 60_000),
      seconds: Math.floor((diff % 60_000) / 1_000),
    }
  }
  const [t, setT] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  useEffect(() => {
    setT(calc())
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

/* ─── Animated counter ─── */

function useAnimatedCount(target: number, duration = 1800): number {
  const [count, setCount] = useState(BASE_COUNT)
  const frame = useRef<number | null>(null)
  useEffect(() => {
    const start = BASE_COUNT
    const startTime = performance.now()
    const step = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(start + (target - start) * eased))
      if (progress < 1) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
    return () => { if (frame.current) cancelAnimationFrame(frame.current) }
  }, [target, duration])
  return count
}

/* ─── Digit tile ─── */

function DigitBlock({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative overflow-hidden rounded-2xl border px-5 py-4 tabular-nums"
        style={{
          background: 'var(--bg-card)',
          borderColor: 'var(--border)',
          boxShadow: 'var(--shadow-md)',
          minWidth: '80px',
        }}
      >
        {/* Subtle top glow */}
        <div
          className="absolute inset-x-0 top-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', opacity: 0.4 }}
        />
        <span
          className="block text-center text-4xl font-extrabold leading-none tracking-tight"
          style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
        >
          {display}
        </span>
      </div>
      <span
        className="text-[10px] font-bold uppercase tracking-[0.15em]"
        style={{ color: 'var(--fg-faint)', fontFamily: 'var(--font-sans)' }}
      >
        {label}
      </span>
    </div>
  )
}

/* ─── Email form ─── */

type FormState = 'idle' | 'loading' | 'success' | 'error'

function WaitlistForm({ onSuccess }: { onSuccess: (count: number) => void }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<FormState>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || state === 'loading') return
    setState('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (res.ok || res.status === 200) {
        setState('success')
        setMessage(data.message ?? "You're on the list!")
        if (data.count) onSuccess(data.count)
      } else {
        setState('error')
        setMessage(data.error ?? 'Something went wrong.')
      }
    } catch {
      setState('error')
      setMessage('Network error — please try again.')
    }
  }

  if (state === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-3 rounded-2xl border px-6 py-4"
        style={{ background: 'rgba(22,163,74,0.08)', borderColor: 'rgba(22,163,74,0.25)' }}
      >
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
          style={{ background: 'rgba(22,163,74,0.15)' }}
        >
          <Check className="h-4 w-4" style={{ color: '#16A34A' }} />
        </div>
        <p className="text-sm font-medium" style={{ color: 'var(--fg)' }}>{message}</p>
      </motion.div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <input
            type="email"
            value={email}
            onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle') }}
            placeholder="your@email.com"
            required
            className="w-full rounded-xl border px-5 py-4 text-sm outline-none ring-0 transition-all duration-200"
            style={{
              background: 'var(--bg-card)',
              borderColor: state === 'error' ? '#DC2626' : 'var(--border)',
              color: 'var(--fg)',
              fontFamily: 'var(--font-body)',
              boxShadow: 'var(--shadow-sm)',
            }}
            onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
            onBlur={(e) => (e.target.style.borderColor = state === 'error' ? '#DC2626' : 'var(--border)')}
          />
        </div>
        <button
          type="submit"
          disabled={state === 'loading'}
          className="btn-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-7 py-4 text-sm font-semibold text-white"
          style={{ minWidth: '160px', opacity: state === 'loading' ? 0.7 : 1 }}
        >
          {state === 'loading' ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
              />
              Joining...
            </>
          ) : (
            <>
              Join the Waitlist
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
      {state === 'error' && (
        <p className="mt-2 text-xs" style={{ color: '#DC2626' }}>{message}</p>
      )}
      <p className="mt-3 text-xs" style={{ color: 'var(--fg-faint)' }}>
        No spam. Ever. We&apos;ll only email you when we launch.
      </p>
    </form>
  )
}

/* ─── Avatar stack ─── */

function AvatarStack({ count }: { count: number }) {
  const initials = ['P', 'M', 'A', 'J', 'S']
  const colors = [
    { bg: '#E0F7FA', fg: '#06B6D4' },
    { bg: '#F0FDF4', fg: '#16A34A' },
    { bg: '#EFF6FF', fg: '#2563EB' },
    { bg: '#FEF9C3', fg: '#D97706' },
    { bg: '#F5F3FF', fg: '#7C3AED' },
  ]
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
        {initials.map((initial, i) => (
          <div
            key={i}
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-bold"
            style={{
              background: colors[i].bg,
              color: colors[i].fg,
              borderColor: 'var(--bg)',
              zIndex: initials.length - i,
            }}
          >
            {initial}
          </div>
        ))}
      </div>
      <p className="text-sm" style={{ color: 'var(--fg-muted)' }}>
        <span
          className="font-bold tabular-nums"
          style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)' }}
        >
          {count.toLocaleString()}
        </span>
        {' '}students already joined
      </p>
    </div>
  )
}

/* ─── Main section ─── */

export function WaitlistSection() {
  const countdown = useCountdown(LAUNCH_DATE)
  const [memberTarget] = useState(COUNT_TARGET)
  const [memberCountOverride, setMemberCountOverride] = useState<number | null>(null)
  const animatedCount = useAnimatedCount(memberTarget)
  const displayCount = memberCountOverride ?? animatedCount

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden py-28"
      style={{ background: 'var(--bg-subtle)' }}
    >
      <div className="absolute inset-x-0 top-0 h-px" style={{ background: 'var(--border)' }} />

      {/* Dot grid background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage: 'radial-gradient(circle, var(--border) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(6,182,212,0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        {/* Launch badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border px-4 py-2"
          style={{ borderColor: 'var(--accent-border)', background: 'var(--accent-bg)' }}
        >
          <span className="relative flex h-2 w-2">
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ background: 'var(--accent)' }}
            />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: 'var(--accent)' }} />
          </span>
          <span
            className="text-[11px] font-bold uppercase tracking-[0.12em]"
            style={{ color: 'var(--accent)', fontFamily: 'var(--font-sans)' }}
          >
            Launching March 9, 2026
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
          style={{ color: 'var(--fg)', fontFamily: 'var(--font-sans)', lineHeight: 1.05 }}
        >
          Get early access.
          <br />
          <span style={{ color: 'var(--fg-muted)' }}>Be first to pass.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mx-auto mt-5 max-w-md text-base leading-relaxed"
          style={{ color: 'var(--fg-muted)' }}
        >
          Join the waitlist and get exclusive early access, a free month of Pro, and
          the chance to shape what we build next.
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.22, duration: 0.6 }}
          className="mt-12 flex items-start justify-center gap-4"
        >
          <DigitBlock value={countdown.days} label="Days" />
          <div
            className="mt-3 text-3xl font-bold"
            style={{ color: 'var(--border-strong)', fontFamily: 'var(--font-sans)', lineHeight: '64px' }}
          >
            :
          </div>
          <DigitBlock value={countdown.hours} label="Hours" />
          <div
            className="mt-3 text-3xl font-bold"
            style={{ color: 'var(--border-strong)', fontFamily: 'var(--font-sans)', lineHeight: '64px' }}
          >
            :
          </div>
          <DigitBlock value={countdown.minutes} label="Minutes" />
          <div
            className="mt-3 text-3xl font-bold"
            style={{ color: 'var(--border-strong)', fontFamily: 'var(--font-sans)', lineHeight: '64px' }}
          >
            :
          </div>
          <DigitBlock value={countdown.seconds} label="Seconds" />
        </motion.div>

        {/* Email form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mx-auto mt-10 max-w-xl"
        >
          <WaitlistForm onSuccess={(count) => setMemberCountOverride(count)} />
        </motion.div>

        {/* Avatar + count */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8 flex justify-center"
        >
          <AvatarStack count={displayCount} />
        </motion.div>

        {/* Perks */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-2"
        >
          {[
            '1 free month of Pro at launch',
            'Shape features before release',
            'Lifetime early-backer pricing',
          ].map((perk) => (
            <div key={perk} className="flex items-center gap-1.5 text-sm" style={{ color: 'var(--fg-muted)' }}>
              <span style={{ color: 'var(--accent)' }}>✦</span>
              {perk}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
