import { StatusMark, statusName, type Status } from '@/brand/status-mark'
import { site } from '@/site'
import { ActionLink } from './action-link'
import styles from './sections.module.css'

export function OneAlert() {
  return (
    <section className={styles.pair}>
      <svg className={styles.errors} viewBox="0 0 838 348" role="img" aria-label="281 repeated errors, one of them sent as an alert">
        <defs>
          <pattern id="errors" width="30" height="32" patternUnits="userSpaceOnUse">
            <rect x="2" y="4" width="22" height="17" fill="var(--bar)" />
          </pattern>
        </defs>
        <rect width="838" height="320" fill="url(#errors)" />
        <rect x="2" y="324" width="22" height="17" fill="var(--hot)" />
      </svg>
      <div>
        <h2 className={styles.title}>
          281 errors.
          <br />
          One alert.
        </h2>
        <p className={styles.text}>
          When the same thing breaks again and again, Keelbolt counts every one but tells you once. The alert goes to the
          team that owns the code.
        </p>
      </div>
    </section>
  )
}

export function Privacy() {
  return (
    <section className={styles.pair}>
      <div>
        <h2 className={styles.title}>
          Some things
          <br />
          should sink.
        </h2>
        <p className={styles.text}>
          Card numbers, phone numbers, passwords and tokens are removed before an error is saved. You choose the fields
          Keelbolt may keep. Everything else is gone.
        </p>
      </div>
      <ul className={styles.fields}>
        <li>error: RequestTimeout</li>
        <li>release: 2.4.0</li>
        <li className={styles.gone}>
          card_number <span className={styles.long} role="img" aria-label="removed" />
        </li>
        <li className={styles.gone}>
          phone <span className={styles.medium} role="img" aria-label="removed" />
        </li>
        <li className={styles.gone}>
          access_token <span className={styles.short} role="img" aria-label="removed" />
        </li>
      </ul>
    </section>
  )
}

const meanings: [Status, string][] = [
  ['new', 'Keelbolt has not seen this error before.'],
  ['back', 'It was fixed, then it returned.'],
  ['open', 'Known, and waiting for a fix.'],
  ['fixed', 'The errors have stopped.'],
]

export function Statuses() {
  return (
    <section className={styles.statuses}>
      <h2 className={styles.title}>Sinking or floating?</h2>
      <ul className={styles.marks}>
        {meanings.map(([status, meaning]) => (
          <li key={status}>
            <StatusMark status={status} size={92} />
            <h3 className={styles.status}>{statusName[status]}</h3>
            <p className={styles.meaning}>{meaning}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

const install = `git clone ${site.links.github}
cd keelbolt-core
docker compose up`

const connect = `Sentry.init({
  dsn: "https://KEY@keelbolt.example.com/1"
})`

export function Install() {
  return (
    <section id="install" className={styles.install}>
      <div>
        <h2 className={styles.title}>Put it under your app.</h2>
        <ActionLink href={site.links.docs}>Read the install guide</ActionLink>
      </div>
      <div className={styles.steps}>
        <div>
          <h3 className={styles.step}>Run it on your server</h3>
          <pre className={styles.code}>{install}</pre>
        </div>
        <div>
          <h3 className={styles.step}>Then point your Sentry SDK at it</h3>
          <pre className={styles.code}>{connect}</pre>
        </div>
      </div>
    </section>
  )
}
