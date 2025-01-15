import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Home from '../app/page'

describe('Home Page', () => {
  it('renders without crashing', () => {
    render(<Home />)
    const mainElement = screen.getByRole('main')
    expect(mainElement).toBeDefined()
  })
})
