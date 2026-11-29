import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'

export const metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description: `How ${SITE_NAME} handles data: no accounts, no comments, and minimal analytics.`,
  alternates: { canonical: `${SITE_URL}/privacy` },
}

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-zinc-300">
      <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
      <p className="text-sm text-zinc-500">Effective 30 November 2026</p>

      <p>
        {SITE_NAME} is a static informational website. You can read every page without creating an
        account, signing in or submitting personal information.
      </p>

      <h2 className="text-xl font-semibold text-white">Information we do not collect</h2>
      <p>
        We do not operate user accounts, comments, newsletters or contact forms. We do not ask for
        your name, address, payment details or game account credentials. Do not send account
        credentials by email; we never need them.
      </p>

      <h2 className="text-xl font-semibold text-white">Technical data</h2>
      <p>
        Like most websites, the hosting provider processes standard request data such as IP address,
        browser type, requested URL and timestamps in order to serve pages and protect the site from
        abuse. That data is handled under the hosting provider's own privacy terms and is not used by
        us to identify individual readers.
      </p>

      <h2 className="text-xl font-semibold text-white">Analytics and advertising</h2>
      <p>
        This site does not currently run third-party advertising or behavioural tracking. If
        privacy-friendly aggregate analytics are added later, this page will be updated before the
        change takes effect. We do not sell reader data.
      </p>

      <h2 className="text-xl font-semibold text-white">External links</h2>
      <p>
        Guides link to official stores, publisher pages and community resources. Once you follow an
        external link, the privacy policy of that destination applies. We are not responsible for
        their content or data practices.
      </p>

      <h2 className="text-xl font-semibold text-white">Contact</h2>
      <p>
        Questions about this policy can be sent to{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>.
      </p>
    </main>
  )
}
