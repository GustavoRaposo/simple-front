import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renderiza a Home na rota /', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /componentes/i })).toBeInTheDocument()
  })
})
