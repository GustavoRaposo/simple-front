import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import CardExamples from './CardExamples'

function renderPage() {
  return render(
    <MemoryRouter>
      <CardExamples />
    </MemoryRouter>
  )
}

describe('CardExamples', () => {
  it('renderiza o título da página', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /^card$/i })).toBeInTheDocument()
  })

  it('exibe link de voltar para home', () => {
    renderPage()
    expect(screen.getByRole('link', { name: /voltar/i })).toHaveAttribute('href', '/')
  })

  it('exibe as 3 variantes de card', () => {
    renderPage()
    expect(screen.getByText('Default')).toBeInTheDocument()
    expect(screen.getByText('Outlined')).toBeInTheDocument()
    expect(screen.getByText('Elevated')).toBeInTheDocument()
  })

  it('exibe card com imagem', () => {
    renderPage()
    expect(screen.getByRole('img', { name: /placeholder/i })).toBeInTheDocument()
  })

  it('exibe card com footer', () => {
    renderPage()
    expect(screen.getByText('Cancelar')).toBeInTheDocument()
    expect(screen.getByText('Confirmar')).toBeInTheDocument()
  })

  it('exibe tabela de referência de props', () => {
    renderPage()
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByText('title')).toBeInTheDocument()
    expect(screen.getByText('variant')).toBeInTheDocument()
  })
})
