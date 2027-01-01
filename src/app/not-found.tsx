import Link from 'next/link'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import styles from './page.module.css'

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className={styles.column}>
        <div className={styles.opening}>
          <h1 className={styles.title}>Page not found</h1>
          <p className={styles.lead}>The address may be wrong, or the page has moved.</p>
          <Link className={styles.link} href="/">
            Go to the home page
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
