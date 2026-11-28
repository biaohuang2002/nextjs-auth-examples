import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    exclude: [
      'auth.test.ts',
      '**/node_modules/**',
      '**/.git/**',
      '**/tests/**'
    ],
    setupFiles: ["./setupFile.ts"],
  },
  resolve: {
    tsconfigPaths: true
  }
})