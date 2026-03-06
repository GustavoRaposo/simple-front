import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Card from './Card'

describe('Card', () => {
  it('renderiza sem props (vazio)', () => {
    const { container } = render(<Card />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renderiza title e subtitle', () => {
    render(<Card title="Meu Card" subtitle="Subtítulo" />)
    expect(screen.getByText('Meu Card')).toBeInTheDocument()
    expect(screen.getByText('Subtítulo')).toBeInTheDocument()
  })

  it('renderiza children no body', () => {
    render(<Card><p>Conteúdo</p></Card>)
    expect(screen.getByText('Conteúdo')).toBeInTheDocument()
  })

  it('renderiza footer', () => {
    render(<Card footer={<button>Ação</button>} />)
    expect(screen.getByRole('button', { name: /ação/i })).toBeInTheDocument()
  })

  it('renderiza image como string (img tag)', () => {
    render(<Card image="https://example.com/img.png" imageAlt="Foto" />)
    const img = screen.getByRole('img', { name: /foto/i })
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', 'https://example.com/img.png')
  })

  it('renderiza image como ReactNode', () => {
    render(<Card image={<div data-testid="custom-img" />} />)
    expect(screen.getByTestId('custom-img')).toBeInTheDocument()
  })

  it('aplica imagePosition left (classe horizontal)', () => {
    const { container } = render(
      <Card image="img.png" imagePosition="left" title="X" />
    )
    expect(container.firstChild.className).toMatch('horizontal')
  })

  it('não aplica horizontal quando imagePosition=top', () => {
    const { container } = render(
      <Card image="img.png" imagePosition="top" title="X" />
    )
    expect(container.firstChild.className).not.toMatch('horizontal')
  })

  it.each(['default', 'outlined', 'elevated'])('aplica variant %s', (variant) => {
    const { container } = render(<Card variant={variant} title="X" />)
    expect(container.firstChild.className).toMatch(variant)
  })

  it('aplica estilos inline customizados', () => {
    render(
      <Card
        borderRadius="12px"
        borderColor="purple"
        backgroundColor="lightyellow"
        padding="2rem"
        shadow="0 2px 4px rgba(0,0,0,0.2)"
        style={{ opacity: 0.95 }}
        title="Estiloso"
      />
    )
    const card = screen.getByText('Estiloso').closest('[class*="card"]')
    expect(card.style.borderRadius).toBe('12px')
    expect(card.style.borderColor).toBe('purple')
    expect(card.style.backgroundColor).toBe('lightyellow')
    expect(card.style.padding).toBe('2rem')
    expect(card.style.boxShadow).toBe('0 2px 4px rgba(0,0,0,0.2)')
    expect(card.style.opacity).toBe('0.95')
  })

  it('aplica className extra', () => {
    const { container } = render(<Card className="extra" />)
    expect(container.firstChild.className).toContain('extra')
  })

  it('não renderiza image quando não fornecida', () => {
    const { container } = render(<Card title="X" />)
    expect(container.querySelector('img')).not.toBeInTheDocument()
  })
})
