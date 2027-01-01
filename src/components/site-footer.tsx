import { site } from '@/site'
import styles from './site-footer.module.css'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.row}>
        <p>Free and open source, Apache 2.0. Works with Sentry SDKs, not affiliated with Sentry.</p>
        <nav className={styles.nav} aria-label="Footer">
          <a className={styles.link} href={site.links.docs}>
            Docs
          </a>
          <a className={styles.link} href={site.links.github}>
            GitHub
          </a>
          <a className={styles.link} href={site.links.security}>
            Security policy
          </a>
        </nav>
      </div>
      <p>
        Built by{' '}
        <a className={styles.link} href={site.maker.url}>
          {site.maker.name}
        </a>
      </p>
    </footer>
  )
}
