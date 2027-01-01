import localFont from 'next/font/local'

export const headline = localFont({
  src: './fonts/sofia-sans-extra-condensed-latin-600-normal.woff2',
  weight: '600',
  variable: '--font-headline',
  fallback: ['Impact', 'sans-serif'],
})

export const text = localFont({
  src: [
    { path: './fonts/b612-latin-400-normal.woff2', weight: '400' },
    { path: './fonts/b612-latin-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-text',
  fallback: ['Verdana', 'sans-serif'],
})

export const code = localFont({
  src: './fonts/red-hat-mono-latin-400-normal.woff2',
  weight: '400',
  variable: '--font-code',
  fallback: ['monospace'],
  preload: false,
})
