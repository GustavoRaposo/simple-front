import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import CarouselExamples from './CarouselExamples'

vi.mock('../../components/Carousel/Carousel', () => ({
  default: ({ slides = [] }) => (
    <div data-testid="carousel">
      {slides.map((s, i) => (
        <div key={i}>{s.content || <span>{s.title || s.imageAlt || ''}</span>}</div>
      ))}
    </div>
  ),
}))

vi.mock('../../components/Card/Card', () => ({
  default: ({ title, children }) => (
    <div>
      {title && <span>{title}</span>}
      {children}
    </div>
  ),
}))

function renderPage() {
  return render(
    <MemoryRouter>
      <CarouselExamples />
    </MemoryRouter>
  )
}

describe('CarouselExamples', () => {
  it('renderiza o título da página', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /^carousel$/i })).toBeInTheDocument()
  })

  it('exibe link de voltar para home', () => {
    renderPage()
    expect(screen.getByRole('link', { name: /voltar/i })).toHaveAttribute('href', '/')
  })

  it('exibe seção padrão', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /^padrão$/i })).toBeInTheDocument()
  })

  it('exibe seção de posições de texto', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /posições de texto/i })).toBeInTheDocument()
  })

  it('exibe seção de cor das setas', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /cor das setas/i })).toBeInTheDocument()
  })

  it('exibe seção de cor dos dots', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /cor dos dots/i })).toBeInTheDocument()
  })

  it('exibe seção de estilo do título', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /estilo do título/i })).toBeInTheDocument()
  })

  it('exibe seção de estilo da descrição', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /estilo da descrição/i })).toBeInTheDocument()
  })

  it('exibe seção de título e descrição estilizados juntos', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /título e descrição estilizados juntos/i })).toBeInTheDocument()
  })

  it('exibe seção de auto-play', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /auto-play/i })).toBeInTheDocument()
  })

  it('exibe seção sem loop', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /sem loop/i })).toBeInTheDocument()
  })

  it('exibe seção sem setas', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /sem setas/i })).toBeInTheDocument()
  })

  it('exibe seção sem dots', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /sem dots/i })).toBeInTheDocument()
  })

  it('exibe seção de altura', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /^altura/i })).toBeInTheDocument()
  })

  it('exibe seção de estilo do container', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /estilo do container/i })).toBeInTheDocument()
  })

  it('exibe seção de conteúdo customizado', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /conteúdo customizado/i })).toBeInTheDocument()
    expect(screen.getByText(/card como conteúdo/i)).toBeInTheDocument()
  })

  it('exibe tabela de referência de props', () => {
    renderPage()
    const tables = screen.getAllByRole('table')
    expect(tables.length).toBeGreaterThanOrEqual(2)
    expect(screen.getAllByText('titleStyle').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('descriptionStyle').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('autoPlay').length).toBeGreaterThanOrEqual(1)
  })

  it('exibe tabela do shape do slide', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /shape do slide/i })).toBeInTheDocument()
    expect(screen.getAllByText('textPosition').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('content').length).toBeGreaterThanOrEqual(1)
  })
})
