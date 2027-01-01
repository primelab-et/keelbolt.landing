import { site } from '@/site'
import styles from './site-footer.module.css'

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p>Free and open source, Apache 2.0. Works with Sentry SDKs, not affiliated with Sentry.</p>
      <p>
        Built by{' '}
        <a className={styles.link} href={site.maker.url}>
          {site.maker.name}
        </a>
      </p>
    </footer>
  )
}
