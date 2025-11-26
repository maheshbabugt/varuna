import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { AppRoot } from './AppRoot'

describe('AppRoot', () => {
  it('renders tab labels', () => {
    render(<AppRoot />)
    expect(screen.getByRole('button', { name: /routes/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /compare/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /banking/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /pooling/i })).toBeInTheDocument()
  })
})


