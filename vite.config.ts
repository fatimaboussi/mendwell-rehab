import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  base: '/mendwell-rehab/',
  plugins: [react(), tailwindcss()],
  build: { outDir: 'docs', emptyOutDir: true },
  test: { include: ['src/**/*.test.ts'] },
})
