'use client'

import styles from './theme-button.module.css'

function flip() {
  const root = document.documentElement
  const current = root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  const next = current === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage can be blocked. The choice still holds until the page is closed.
  }
}

/* Both labels are in the page and CSS shows the right one, so the label is correct before any script runs. */
export function ThemeButton() {
  return (
    <button type="button" className={styles.button} onClick={flip}>
      <span className={styles.toDark}>Dark theme</span>
      <span className={styles.toLight}>Light theme</span>
    </button>
  )
}
