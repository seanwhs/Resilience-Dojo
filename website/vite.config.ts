import react from '@vitejs/plugin-react'
// Relative base ('./') makes the built bundle work from any mount path —
// GitHub Pages project sites (/user.github.io/repo/), custom domains and
// file:// previews — without per-environment configuration. Hash routing
// keeps deep links working because the server only ever serves index.html.
export default { base: process.env.VITE_BASE ?? './', plugins: [react()] }
