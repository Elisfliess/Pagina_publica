import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Caminhos relativos: funciona em https://usuario.github.io/<repositorio>/ sem configurar nada.
  base: './',
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/v1': 'http://localhost:8080',
    },
  },
  test: {
    include: ['tests/**/*.{test,spec}.{ts,tsx}'],
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    css: true,
    coverage: { reporter: ['text', 'html'] },
  },
})
