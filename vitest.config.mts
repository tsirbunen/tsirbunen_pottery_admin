import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vitest/config'

// We need longer timeouts when debugging in VSCode (1 hour vs 5 seconds)
const isDebug = !!process.env.VSCODE_INSPECTOR_OPTIONS || process.execArgv.some((a) => a.includes('inspect'))
const timeout = isDebug ? 60 * 60 * 1000 : 5000

// NOTE: Other testing tools will also be used. Vitest test files
// should contain the identifier ".test." in their filename to
// distinguish them from e2e tests (which use Playwright).

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    include: ['**/*.test.{ts,tsx}'],
    exclude: ['e2e/**', 'node_modules/**', '.next/**', 'dist/**'],
    environment: 'jsdom',
    globals: true,
    inspect: true,
    fileParallelism: false,
    css: true,
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: timeout,
    hookTimeout: timeout,
    teardownTimeout: timeout
  }
})
