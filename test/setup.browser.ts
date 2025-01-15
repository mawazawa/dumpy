import { vi, expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Debug logging for test setup
console.log('[TEST SETUP] Initializing browser test environment')

// Mock scrollIntoView
if (typeof window !== 'undefined') {
  console.log('[TEST SETUP] Window detected - setting up DOM mocks')

  Element.prototype.scrollIntoView = vi.fn(() => {
    console.log('[MOCK] scrollIntoView called')
  })

  // Mock pointer capture methods with logging
  Element.prototype.setPointerCapture = vi.fn((pointerId) => {
    console.log(`[MOCK] setPointerCapture called with pointerId: ${pointerId}`)
  })
  Element.prototype.releasePointerCapture = vi.fn((pointerId) => {
    console.log(`[MOCK] releasePointerCapture called with pointerId: ${pointerId}`)
  })
  Element.prototype.hasPointerCapture = vi.fn((pointerId) => {
    console.log(`[MOCK] hasPointerCapture called with pointerId: ${pointerId}`)
    return false
  })
} else {
  console.warn('[TEST SETUP] Window not defined - skipping DOM mocks')
}

// Clean up after each test
afterEach(() => {
  console.log('[TEST CLEANUP] Running cleanup...')
  cleanup() // Clean up any mounted React components
  vi.clearAllMocks()
  console.log('[TEST CLEANUP] Completed - mocks cleared')
})