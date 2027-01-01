import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import styles from './page.module.css'

export default function Page() {
  return (
    <div className={styles.page}>
      <SiteHeader />
      <main className={styles.opening}>
        <h1 className={styles.headline}>
          Stay
          <br />
          upright.
        </h1>
        <p className={styles.lead}>
          The part that keeps a boat upright is the part nobody sees. Keelbolt is an open-source error tracker that does
          that job for your apps, on your own server.
        </p>
      </main>
      <SiteFooter />
    </div>
  )
}
