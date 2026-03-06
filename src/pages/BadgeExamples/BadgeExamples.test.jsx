import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import BadgeExamples from './BadgeExamples'

function renderPage() {
  return render(
    <MemoryRouter>
      <BadgeExamples />
    </MemoryRouter>
  )
}

describe('BadgeExamples', () => {
  it('renderiza o título da página', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /^badge$/i })).toBeInTheDocument()
  })

  it('exibe link de voltar para home', () => {
    renderPage()
    expect(screen.getByRole('link', { name: /voltar/i })).toHaveAttribute('href', '/')
  })

  it('exibe as 5 variantes', () => {
    renderPage()
    expect(screen.getByText('Default')).toBeInTheDocument()
    expect(screen.getByText('Success')).toBeInTheDocument()
    expect(screen.getByText('Warning')).toBeInTheDocument()
    expect(screen.getByText('Danger')).toBeInTheDocument()
    expect(screen.getByText('Info')).toBeInTheDocument()
  })

  it('exibe exemplos com ícone', () => {
    renderPage()
    expect(screen.getByText('Ativo')).toBeInTheDocument()
    expect(screen.getByText('Pendente')).toBeInTheDocument()
  })

  it('exibe tabela de referência de props', () => {
    renderPage()
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByText('label')).toBeInTheDocument()
    expect(screen.getByText('variant')).toBeInTheDocument()
  })
})
