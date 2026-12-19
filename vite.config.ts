import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: './', // works at any address (see AGENTS.md)
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})

