/**
 * Theme Toggle Component
 *
 * A button component that toggles between light and dark themes.
 * Uses next-themes for theme management and Lucide icons for visuals.
 *
 * @version 1.0.0
 * @lastModified 2024-01-11
 */

'use client'

import * as React from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import { Button } from '@/components/ui/button'

console.log('[THEME-TOGGLE] Initializing theme toggle component')

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  console.log('[THEME-TOGGLE] Current theme:', theme)

  const toggleTheme = React.useCallback(() => {
    console.log('[THEME-TOGGLE] Toggling theme from:', theme)
    setTheme(theme === 'light' ? 'dark' : 'light')
  }, [theme, setTheme])

  // Prevent hydration mismatch
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    console.log('[THEME-TOGGLE] Component mounted')
    setMounted(true)
  }, [])

  if (!mounted) {
    console.log('[THEME-TOGGLE] Skipping render - not mounted')
    return null
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}