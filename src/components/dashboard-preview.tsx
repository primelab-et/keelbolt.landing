'use client'

import { useState } from 'react'
import { ErrorChart } from '@/brand/error-chart'
import { StatusMark, statusName } from '@/brand/status-mark'
import styles from './dashboard-preview.module.css'
import { everything, firstHour, issues, sum, usual } from './preview-data'

export function DashboardPreview() {
  const [selected, setSelected] = useState(issues[0])

  return (
    <section id="dashboard" className={styles.preview} aria-label="Dashboard preview">
      <div className={styles.board}>
        <div className={styles.summary}>
          <h2 className={styles.title}>Errors tripled after release 2.4.0</h2>
          <p className={styles.totals}>792 errors, 307 people, last 24 hours</p>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Issue</th>
              <th scope="col" className={styles.chartCell}>
                <span className={styles.hours}>
                  {['20:00', '00:00', '04:00', '08:00', '12:00', '16:00'].map((hour) => (
                    <span key={hour}>{hour}</span>
                  ))}
                </span>
              </th>
              <th scope="col" className={styles.count}>
                Errors
              </th>
              <th scope="col" className={styles.people}>
                People
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className={styles.all}>
              <th scope="row">
                <span className={styles.name}>Everything</span>
                <span className={styles.hint}>The deeper the bar, the more errors that hour.</span>
              </th>
              <td className={styles.chartCell}>
                <div className={styles.deepChart}>
                  <ErrorChart
                    values={everything}
                    usual={usual}
                    scale={176 / 79}
                    firstHour={firstHour}
                    label="Errors per hour, hanging from the top line. Usually up to 30 an hour, then 58 to 79 after release 2.4.0 at 14:00."
                  />
                  <span className={styles.usual}>Usual depth, up to 30 an hour</span>
                  <span className={styles.release}>Release 2.4.0</span>
                </div>
              </td>
              <td className={styles.count}>{sum(everything)}</td>
              <td className={styles.people}>307</td>
            </tr>
            {issues.map((issue) => {
              const errors = sum(issue.values)
              const status = statusName[issue.status] + issue.detail
              return (
                <tr key={issue.name} className={issue === selected ? styles.selected : undefined}>
                  <th scope="row">
                    <button
                      type="button"
                      className={styles.pick}
                      aria-pressed={issue === selected}
                      onClick={() => setSelected(issue)}
                    >
                      <StatusMark status={issue.status} size={30} />
                      <span>
                        <span className={styles.name}>{issue.name}</span>
                        <span className={styles.status}>{status}</span>
                      </span>
                    </button>
                  </th>
                  <td className={styles.chartCell}>
                    <div className={styles.rowChart}>
                      <ErrorChart
                        values={issue.values}
                        usual={issue.status === 'new' ? 0 : undefined}
                        scale={64 / 57}
                        firstHour={firstHour}
                        label={`${issue.name}, ${errors} errors in 24 hours. ${status}`}
                      />
                    </div>
                  </td>
                  <td className={styles.count}>{errors}</td>
                  <td className={styles.people}>{issue.people}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className={styles.rest}>10 smaller issues made the other 153 errors</p>
      </div>

      <div className={styles.panel} role="region" aria-label="Selected issue" aria-live="polite">
        <p className={styles.panelStatus}>
          <StatusMark status={selected.status} size={60} />
          {statusName[selected.status] + selected.detail}
        </p>
        <div>
          <h3 className={styles.panelTitle}>{selected.name}</h3>
          <p className={styles.story}>{selected.story}</p>
        </div>
        <div>
          <h4 className={styles.label}>Where it broke</h4>
          <ol className={styles.trace}>
            {selected.trace.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>
        <div>
          <h4 className={styles.label}>Removed before saving</h4>
          <ul className={styles.removed}>
            <li>
              access_token <span className={styles.cardBar} role="img" aria-label="removed" />
            </li>
            <li>
              phone <span className={styles.phoneBar} role="img" aria-label="removed" />
            </li>
          </ul>
        </div>
        <div>
          <h4 className={styles.label}>Owner</h4>
          <p className={styles.owner}>{selected.team}</p>
        </div>
      </div>
    </section>
  )
}
