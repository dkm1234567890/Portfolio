import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The GitHub Pages project path uses the repository's exact casing.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/Portfolio/' : '/',
  plugins: [react(), tailwindcss()],
}))
