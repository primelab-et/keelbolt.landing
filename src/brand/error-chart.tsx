import styles from './error-chart.module.css'

type Props = {
  /* Errors per hour, oldest first. */
  values: number[]
  /* The usual level. Only what goes past it turns red. Leave it out to keep every bar gray. */
  usual?: number
  /* Pixels for one error. */
  scale: number
  /* The clock hour of the first bar. */
  firstHour: number
  label: string
}

/* Bars hang from the top line, so deeper means worse. Sizes are SVG attributes because inline styles are blocked. */
export function ErrorChart({ values, usual = Infinity, scale, firstHour, label }: Props) {
  const column = 100 / values.length
  return (
    <svg className={styles.chart} role="img" aria-label={label}>
      {values.map((value, i) => {
        const calm = Math.min(value, usual)
        const over = value - calm
        const x = `${i * column}%`
        const hour = String((firstHour + i) % 24).padStart(2, '0')
        return (
          <g key={i}>
            <title>{`${hour}:00, ${value} errors`}</title>
            {calm > 0 && <rect className={styles.calm} x={x} height={Math.max(3, calm * scale)} />}
            {over > 0 && <rect className={styles.over} x={x} y={calm * scale} height={Math.max(3, over * scale)} />}
          </g>
        )
      })}
    </svg>
  )
}
