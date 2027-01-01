import styles from './status-mark.module.css'

export type Status = 'new' | 'back' | 'open' | 'fixed'

export const statusName: Record<Status, string> = {
  new: 'New',
  back: 'Came back',
  open: 'Still open',
  fixed: 'Fixed',
}

/* Lines are drawn with a stroke, weights are filled. An open issue has a hollow weight, so it has no fill. */
const shapes: Record<Status, { line: string; weight?: string }> = {
  new: { line: 'M3 5H21M12 5V13', weight: 'M8 17a4 4 0 1 0 8 0a4 4 0 1 0-8 0Z' },
  back: {
    line: 'M3 10H21M12 10V15M9.8 5a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0-4.4 0Z',
    weight: 'M8.5 18.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0Z',
  },
  open: { line: 'M3 5H21M12 5V13M8 17a4 4 0 1 0 8 0a4 4 0 1 0-8 0Z' },
  fixed: { line: 'M3 18H21', weight: 'M8 11a4 4 0 1 0 8 0a4 4 0 1 0-8 0Z' },
}

/* Hidden from screen readers, because the status name must always be written beside the mark. */
export function StatusMark({ status, size }: { status: Status; size: number }) {
  const { line, weight } = shapes[status]
  return (
    <svg className={`${styles.mark} ${styles[status]}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {weight && <path d={weight} fill="currentColor" />}
    </svg>
  )
}
