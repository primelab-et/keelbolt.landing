import Link from 'next/link'
import { Logo } from '@/brand/logo'
import { site } from '@/site'
import styles from './site-header.module.css'
import { ThemeButton } from './theme-button'

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Link className={styles.home} href="/">
        <Logo className={styles.logo} />
      </Link>
      <nav className={styles.nav} aria-label="Main">
        <a href={site.links.docs}>Docs</a>
        <a href={site.links.github}>GitHub</a>
        <ThemeButton />
      </nav>
    </header>
  )
}
