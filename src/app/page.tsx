import { ActionLink } from '@/components/action-link'
import { DashboardPreview } from '@/components/dashboard-preview'
import { Install, OneAlert, Privacy, Statuses } from '@/components/sections'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { WaterScene } from '@/components/water-scene'
import styles from './page.module.css'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <div className={styles.water}>
          <WaterScene />
          <div className={styles.column}>
            <div className={styles.opening}>
              <h1 className={styles.headline}>
                Stay
                <br />
                upright.
              </h1>
              <p className={styles.lead}>
                The part that keeps a boat upright is the part nobody sees. Keelbolt is an open-source error tracker that
                does that job for your apps, on your own server.
              </p>
              <div className={styles.actions}>
                <ActionLink href="#install">Install Keelbolt</ActionLink>
                <a className={styles.link} href="#dashboard">
                  See the dashboard
                </a>
              </div>
            </div>
            <DashboardPreview />
          </div>
        </div>
        <div className={`${styles.column} ${styles.sections}`}>
          <OneAlert />
          <Privacy />
          <Statuses />
          <Install />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
