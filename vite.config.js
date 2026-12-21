import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { farm, missingSetup } from './src/config.js'

const farmDetails = {
  name: 'farm-details',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replaceAll('%FARM_NAME%', farm.name) },
  closeBundle() {
    const missing = missingSetup()
    if (missing.length) console.warn(`\nNot ready to publish. Still to set in src/config.js: ${missing.join(', ')}\n`)
  },
}

export default defineConfig({
  base: './', // works on any static host, including in a subfolder
  plugins: [react(), farmDetails],
})
