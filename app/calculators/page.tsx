import type { Metadata } from 'next'
import Link from 'next/link'
import BossTimer from '../../components/BossTimer'
import { makeOpenGraph, makeTwitter, SITE_URL } from '../../lib/seo'
import { SITE_NAME } from '../../lib/site-config'

const PAGE_TITLE = 'Idle Breaker Boss Arena Timer | Idle Breaker Guide'
const PAGE_DESCRIPTION =
  'A free 90-second timer for Idle Breaker Boss Arena runs, plus links to the boss rotation, element and gear guides.'

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/calculators` },
  openGraph: makeOpenGraph({ title: PAGE_TITLE, description: PAGE_DESCRIPTION, url: `${SITE_URL}/calculators` }),
  twitter: makeTwitter({ title: PAGE_TITLE, description: PAGE_DESCRIPTION }),
}

export default function CalculatorsIndex() {
  return (
    <main className="page-container">
      <header className="mb-8">
        <p className="text-xs font-medium uppercase tracking-wider text-[var(--grey-2)] mb-2">Tool</p>
        <h1 className="text-2xl md:text-3xl font-bold text-[var(--white-1)]">Idle Breaker Boss Arena Timer</h1>
        <p className="mt-3 max-w-2xl text-sm md:text-base text-[var(--grey-1)] leading-relaxed">
          Boss Arena runs are a 90-second damage race. Start the timer when the fight begins, use the opening seconds
          for your burst window, and reset between attempts.
        </p>
      </header>

      <div className="max-w-2xl">
        <BossTimer />
        <div className="mt-6 rounded-[var(--radius-card)] border border-[var(--dark-5)] bg-[var(--dark-2)] p-5">
          <h2 className="text-base font-semibold text-[var(--white-2)]">Before you start the clock</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--grey-1)]">
            <li>Check the weekly boss and its element in the <Link href="/guides/boss-arena">Boss Arena guide</Link>.</li>
            <li>Bring the weapon that matches the boss weakness, not your highest raw-damage pick.</li>
            <li>Use the <Link href="/guides/weapons-and-gear">gear priority guide</Link> to decide what to upgrade between attempts.</li>
          </ul>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[var(--grey-2)]">
          The 90-second format is community-reported and may change between updates. The timer is a practice aid, not
          an official in-game feature. See the <Link href="/guides/boss-arena">Boss Arena guide</Link> for the current rotation notes.
        </p>
      </div>
    </main>
  )
}
