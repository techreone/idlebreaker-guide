'use client'

import { useEffect, useRef, useState } from 'react'

const DURATION = 90

export default function BossTimer() {
  const [seconds, setSeconds] = useState(DURATION)
  const [running, setRunning] = useState(false)
  const endRef = useRef<number | null>(null)

  useEffect(() => {
    if (!running) return
    endRef.current = Date.now() + seconds * 1000
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.ceil(((endRef.current ?? 0) - Date.now()) / 1000))
      setSeconds(left)
      if (left === 0) {
        setRunning(false)
        window.clearInterval(id)
      }
    }, 200)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const reset = () => {
    setRunning(false)
    setSeconds(DURATION)
  }

  const pct = ((DURATION - seconds) / DURATION) * 100

  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--dark-5)] bg-[var(--dark-2)] p-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--grey-3)]">Boss run timer</p>
          <p className="mt-2 font-mono text-6xl font-bold tabular-nums text-[var(--white-1)]">
            0:{seconds.toString().padStart(2, '0')}
          </p>
        </div>
        <span className="rounded-full border border-[var(--dark-5)] px-3 py-1 text-xs text-[var(--grey-1)]">
          {seconds === 0 ? 'Run over' : running ? 'Running' : 'Ready'}
        </span>
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[var(--dark-3)]">
        <div
          className="h-full rounded-full bg-[var(--accent-main)] transition-[width] duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => (seconds === 0 ? reset() : setRunning((v) => !v))}
          className="rounded-[var(--radius-item)] bg-[var(--accent-main)] px-5 py-2.5 text-sm font-semibold text-[var(--dark-1)] transition-opacity hover:opacity-90"
        >
          {seconds === 0 ? 'Reset' : running ? 'Pause' : 'Start run'}
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-[var(--radius-item)] border border-[var(--dark-5)] px-5 py-2.5 text-sm font-semibold text-[var(--white-2)] transition-colors hover:border-[var(--dark-6)]"
        >
          Reset
        </button>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-[var(--grey-2)]">
        The community-reported Boss Arena format is a 90-second damage race. Use this timer to practise your opening
        burst, then check the boss rotation and element notes in the guide.
      </p>
    </div>
  )
}
