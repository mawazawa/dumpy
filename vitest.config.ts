/**
 * ⚠️ VITEST CONFIGURATION - DO NOT USE JEST! ⚠️
 *
 * This project uses Vitest for testing - NEVER add Jest dependencies!
 * If you're tempted to add Jest, remember:
 * - Vitest is faster and more modern
 * - Vitest has better ESM support
 * - Vitest integrates perfectly with our Next.js setup
 *
 * Test Organization:
 * - Unit tests: **/__tests__/*test.{ts,tsx}
 * - Integration tests: **/integration/*test.{ts,tsx}
 * - Component tests: **/*test.{ts,tsx}
 *
 * @version 1.0.0
 * @lastModified 2024-01-11
 */

import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

console.log('[VITEST CONFIG] ⚠️ Using Vitest - DO NOT ADD JEST DEPENDENCIES! ⚠️')
console.log('[VITEST CONFIG] 📊 Setting up coverage thresholds and performance monitoring')

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./test/setup.ts'],
    reporters: ['verbose'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', '.next/', 'coverage/'],
      thresholds: {
        statements: 80,
        branches: 70,
        functions: 80,
        lines: 80
      }
    },
    include: [
      '**/__tests__/**/*.{test,spec}.{ts,tsx}',
      '**/integration/**/*.{test,spec}.{ts,tsx}',
      '**/*.{test,spec}.{ts,tsx}'
    ],
    exclude: ['node_modules', '.next', 'playwright/'],
    slowTestThreshold: 1000,
    testTimeout: 10000,
    pool: 'threads',
    poolOptions: {
      threads: {
        singleThread: false
      }
    }
  },
})