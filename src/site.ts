/* Every outside address and shared fact lives here, so a move is a one-line change. */
/* The main project's repository. It does not exist yet, so these links work only after it is published. */
const core = 'https://github.com/primelab-et/keelbolt-core'

export const site = {
  name: 'Keelbolt',
  url: 'https://keelbolt.et',
  description:
    'Keelbolt is an open-source error tracker that runs on your own server. It groups repeated errors, removes private data before saving, and sends one clear alert.',
  links: {
    github: core,
    docs: `${core}#readme`,
    security: `${core}/blob/main/SECURITY.md`,
  },
  maker: { name: 'Primelab Technologies', url: 'https://primelab.et' },
} as const
