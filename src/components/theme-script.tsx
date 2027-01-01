/* Runs before the page draws, so a saved choice never flashes the other theme. */
const script = `try{const t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}`

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}
