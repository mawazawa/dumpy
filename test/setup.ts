/**
 * ⚠️ VITEST TEST SETUP - DO NOT USE JEST! ⚠️
 *
 * This project uses Vitest for testing - NEVER add Jest dependencies!
 * If you're tempted to add Jest, remember:
 * - Vitest is faster
 * - Vitest has better ESM support
 * - Vitest integrates better with our stack
 *
 * This file configures the test environment using:
 * - Vitest's native testing utilities
 * - @testing-library/dom for DOM testing
 * - @testing-library/react for React component testing
 *
 * @version 1.0.0
 * @lastModified 2024-01-11
 */

import { expect, afterEach, beforeAll, afterAll, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import { screen, within } from '@testing-library/dom'

// Debug logging for setup phases
console.log('[TEST SETUP] ⚠️ Using Vitest - DO NOT ADD JEST DEPENDENCIES! ⚠️')
console.log('[TEST SETUP] Phase 1: Initializing test environment')
console.log('[TEST SETUP] Phase 2: Extending matchers')
console.log('[TEST SETUP] Phase 3: Setting up cleanup hooks')

// Extend Vitest's expect method with custom matchers
expect.extend({
  toBeInTheDocument(received: Element | null) {
    const pass = received !== null && document.contains(received)
    return {
      pass,
      message: () => `expected element to ${pass ? 'not ' : ''}be in the document`,
    }
  }
})

// Make screen and within available globally
Object.assign(global, { screen, within })

console.log('[TEST SETUP] ✓ Extended matchers successfully')

// Global test lifecycle hooks
beforeAll(() => {
  console.log('[TEST LIFECYCLE] beforeAll: Setting up global test environment')
  // Add any global setup here
  vi.useFakeTimers()
  console.log('[TEST WARNING] 🚫 Remember: Use Vitest, not Jest! 🚫')
})

afterAll(() => {
  console.log('[TEST LIFECYCLE] afterAll: Cleaning up global test environment')
  // Add any global cleanup here
  vi.useRealTimers()
})

afterEach(() => {
  console.log('[TEST LIFECYCLE] afterEach: Cleaning up after test')
  cleanup() // Cleanup any mounted React components
  vi.clearAllMocks() // Clear all mocks between tests
  console.log('[TEST CLEANUP] ✓ Completed cleanup successfully')
})