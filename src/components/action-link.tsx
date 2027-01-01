import type { ReactNode } from 'react'
import styles from './action-link.module.css'

/* The large landing button. Use one per view. */
export function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className={styles.action} href={href}>
      {children}
    </a>
  )
}
