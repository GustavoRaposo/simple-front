import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import Home from './Home'

function renderHome() {
  return render(
    <MemoryRouter>
      <Home />
    </MemoryRouter>
  )
}

describe('Home', () => {
  it('renderiza o título', () => {
    renderHome()
    expect(screen.getByRole('heading', { name: /componentes/i })).toBeInTheDocument()
  })

  it('exibe os 6 componentes listados', () => {
    renderHome()
    expect(screen.getByText('Button')).toBeInTheDocument()
    expect(screen.getByText('Badge')).toBeInTheDocument()
    expect(screen.getByText('Card')).toBeInTheDocument()
    expect(screen.getByText('FormField')).toBeInTheDocument()
    expect(screen.getByText('Carousel')).toBeInTheDocument()
    expect(screen.getByText('Header')).toBeInTheDocument()
  })

  it('links apontam para rotas corretas', () => {
    renderHome()
    expect(screen.getByRole('link', { name: /button/i })).toHaveAttribute(
      'href',
      '/components/button'
    )
    expect(screen.getByRole('link', { name: /badge/i })).toHaveAttribute(
      'href',
      '/components/badge'
    )
    expect(screen.getByRole('link', { name: /card/i })).toHaveAttribute(
      'href',
      '/components/card'
    )
    expect(screen.getByRole('link', { name: /formfield/i })).toHaveAttribute(
      'href',
      '/components/form-field'
    )
    expect(screen.getByRole('link', { name: /carousel/i })).toHaveAttribute(
      'href',
      '/components/carousel'
    )
    expect(screen.getByRole('link', { name: /header/i })).toHaveAttribute(
      'href',
      '/components/header'
    )
  })
})
