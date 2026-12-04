import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://localhost:4174/mendwell-rehab/', launchOptions: { executablePath: '/opt/pw-browsers/chromium' }, trace: 'off' },
  webServer: { command: 'npx vite build && npx vite preview --port 4174 --strictPort', url: 'http://localhost:4174/mendwell-rehab/', reuseExistingServer: false, timeout: 120_000 },
})
