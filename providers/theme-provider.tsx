/**
 * Theme Provider Component
 *
 * Provides theme context and dark mode functionality for the application.
 * Uses next-themes for SSR-compatible theme management.
 *
 * @version 1.0.0
 * @lastModified 2024-01-11
 */

'use client'

import * as React from 'react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { type ThemeProviderProps } from 'next-themes/dist/types'

console.log('[THEME] Initializing theme provider')

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  console.log('[THEME] Setting up theme with props:', props)

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={true}
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}