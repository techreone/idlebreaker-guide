import { CONTACT_EMAIL, SITE_NAME, SITE_URL } from '../../lib/site-config'

export const metadata = {
  title: `About — ${SITE_NAME}`,
  description: `Who runs ${SITE_NAME}, what the site covers, and how the guides are researched and updated.`,
  alternates: { canonical: `${SITE_URL}/about` },
}

export default function Page() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-zinc-300">
      <h1 className="text-3xl font-bold text-white">{`About ${SITE_NAME}`}</h1>

      <p>
        {SITE_NAME} is an independent, reader-supported guide site for <em>Idle Breaker</em>, the
        free-to-play zombie survival game from Estoty, published on consoles and PC by QubicGames.
        The site is written for players who want to spend less time guessing and more time breaking,
        looting and defending the Safe Haven.
      </p>

      <h2 className="text-xl font-semibold text-white">What we cover</h2>
      <p>
        Our guides focus on the systems that actually gate progress: resource routing and breakable
        respawns, weapon and gear priorities, Breaker Tool upgrades, the Safe Haven rebuild, Camp
        Defense preparation, Boss Arena attempts, and the free-to-play economy. Platform guides
        explain the differences between the PlayStation, Xbox, Switch, PC and mobile versions,
        including trophies and achievements.
      </p>

      <h2 className="text-xl font-semibold text-white">How the guides are researched</h2>
      <p>
        Every article is checked against official store listings, publisher announcements, in-game
        menus and patch notes first. Where a number is not published, we say so instead of inventing
        one. Community reports are used only for behaviour we can cross-check, and time-sensitive
        details are labelled with the version or date they were verified. If you spot something that
        changed after an update, email us and we will correct it.
      </p>

      <h2 className="text-xl font-semibold text-white">Independence</h2>
      <p>
        This is a fan site. It is not affiliated with, endorsed by or sponsored by Estoty or
        QubicGames. Game names, logos and screenshots belong to their respective owners and are used
        here for identification and commentary. The site does not sell in-game currency, accounts or
        boosting services.
      </p>

      <p>
        Contact: <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>
      </p>
    </main>
  )
}
