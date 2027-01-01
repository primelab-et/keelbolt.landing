import type { Status } from '@/brand/status-mark'

/* Invented data. The numbers agree with each other: these four issues plus 153 smaller errors make 792. */
export const firstHour = 20
export const usual = 30
export const everything = [
  19, 24, 17, 21, 18, 15, 14, 16, 19, 22, 24, 27, 25, 23, 26, 28, 30, 28, 58, 79, 74, 66, 61, 58,
]

export type Issue = {
  name: string
  status: Status
  /* What follows the status name. */
  detail: string
  people: number
  team: string
  values: number[]
  story: string
  trace: [string, string, string]
}

export const issues: [Issue, ...Issue[]] = [
  {
    name: 'RequestTimeout',
    status: 'new',
    detail: ', since 14:00',
    people: 164,
    team: 'Nobody yet',
    values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 38, 57, 53, 47, 44, 42],
    story:
      'The storage service did not answer within 30 seconds. It began with release 2.4.0 and causes 71% of errors since then.',
    trace: ['upload.go:142 Submit', 'storage.go:88 Call', 'http.go:31 Do'],
  },
  {
    name: 'SessionExpiredError',
    status: 'back',
    detail: ' at 02:00',
    people: 61,
    team: 'Backend',
    values: [0, 0, 0, 0, 0, 0, 2, 3, 4, 5, 8, 10, 11, 11, 12, 12, 13, 12, 8, 8, 8, 8, 7, 6],
    story:
      'People are signed out before their session should end. It was marked as fixed before, then returned at 02:00.',
    trace: ['session.go:58 Verify', 'session.go:22 Handle', 'router.go:104 Serve'],
  },
  {
    name: 'UserSettingsMissing',
    status: 'open',
    detail: '',
    people: 48,
    team: 'Backend',
    values: [4, 6, 4, 5, 4, 3, 3, 3, 3, 3, 5, 6, 5, 5, 6, 7, 7, 6, 6, 6, 6, 5, 5, 4],
    story: 'Some people have no saved settings, so the page fails for them. The rate has been steady all day.',
    trace: ['settings.go:31 Load', 'settings.go:12 Get', 'router.go:104 Serve'],
  },
  {
    name: 'DateFormatMismatch',
    status: 'fixed',
    detail: ', quiet since 09:00',
    people: 39,
    team: 'Platform',
    values: [9, 11, 8, 10, 9, 7, 6, 7, 8, 9, 5, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    story: 'A date arrived with the day and month swapped. The fix is out, with no errors since 09:00.',
    trace: ['date.go:77 Parse', 'report.go:64 Build', 'router.go:104 Serve'],
  },
]

export const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
