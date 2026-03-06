import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect } from 'vitest'
import ButtonExamples from './ButtonExamples'

function renderPage() {
  return render(
    <MemoryRouter>
      <ButtonExamples />
    </MemoryRouter>
  )
}

describe('ButtonExamples', () => {
  it('renderiza o título da página', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /^button$/i })).toBeInTheDocument()
  })

  it('exibe link de voltar para home', () => {
    renderPage()
    expect(screen.getByRole('link', { name: /voltar/i })).toHaveAttribute('href', '/')
  })

  it('exibe seção de variantes com os 4 botões', () => {
    renderPage()
    expect(screen.getByText('Primary')).toBeInTheDocument()
    expect(screen.getByText('Secondary')).toBeInTheDocument()
    expect(screen.getByText('Ghost')).toBeInTheDocument()
    expect(screen.getByText('Danger')).toBeInTheDocument()
  })

  it('exibe seção de tamanhos', () => {
    renderPage()
    expect(screen.getByText('Small')).toBeInTheDocument()
    expect(screen.getByText('Medium')).toBeInTheDocument()
    expect(screen.getByText('Large')).toBeInTheDocument()
  })

  it('exibe seção de estados', () => {
    renderPage()
    expect(screen.getByText('Disabled')).toBeInTheDocument()
    expect(screen.getByText('Loading')).toBeInTheDocument()
  })

  it('exibe tabela de referência de props', () => {
    renderPage()
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByText('variant')).toBeInTheDocument()
    expect(screen.getByText('size')).toBeInTheDocument()
  })
})
