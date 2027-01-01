import { Logo } from '@/brand/logo'
import styles from './site-header.module.css'
import { ThemeButton } from './theme-button'

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <Logo className={styles.logo} />
      <ThemeButton />
    </header>
  )
}
