import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'

export const metadata = {
  title: `Terms of Use — ${SITE_NAME}`,
  description: `Terms for using ${SITE_NAME}: informational content, no warranties, and trademark attribution.`,
  alternates: { canonical: `${SITE_URL}/tos` },
}

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-zinc-300">
      <h1 className="text-3xl font-bold text-white">Terms of Use</h1>
      <p className="text-sm text-zinc-500">Effective 30 November 2026</p>

      <p>
        By using {SITE_NAME} you agree to these terms. If you do not agree, please stop using the
        site.
      </p>

      <h2 className="text-xl font-semibold text-white">Informational purpose</h2>
      <p>
        All content is provided for general information and entertainment about the game{' '}
        <em>Idle Breaker</em>. Guides describe our own observations and publicly available
        information. Game systems, rewards, prices and availability can change without notice, so
        treat version-specific details as a snapshot rather than a guarantee.
      </p>

      <h2 className="text-xl font-semibold text-white">No warranties</h2>
      <p>
        The site is provided "as is" without warranties of any kind. We aim for accuracy but do not
        guarantee that every page is complete, current or error-free. You use the guides at your own
        discretion.
      </p>

      <h2 className="text-xl font-semibold text-white">Intellectual property</h2>
      <p>
        <em>Idle Breaker</em>, its logo and related assets are trademarks or copyrighted works of
        Estoty and QubicGames. Screenshots are used for identification, commentary and instruction.
        This site is independent and is not endorsed by either company. Our original writing may not
        be republished wholesale without permission.
      </p>

      <h2 className="text-xl font-semibold text-white">External links and purchases</h2>
      <p>
        Links to stores, publishers or community sites are provided for convenience. We do not
        control those destinations and are not responsible for their content, availability or
        transactions. Any purchase you make is between you and the platform selling it.
      </p>

      <h2 className="text-xl font-semibold text-white">Changes</h2>
      <p>
        We may update these terms as the site changes. The effective date above will be revised when
        we do.
      </p>

      <h2 className="text-xl font-semibold text-white">Contact</h2>
      <p>
        Questions can be sent to{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>.
      </p>
    </main>
  )
}
