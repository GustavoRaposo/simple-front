import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import Badge from './Badge'

describe('Badge', () => {
  it('renderiza o label', () => {
    render(<Badge label="Ativo" />)
    expect(screen.getByText('Ativo')).toBeInTheDocument()
  })

  it.each(['default', 'success', 'warning', 'danger', 'info'])(
    'aplica variant %s',
    (variant) => {
      const { container } = render(<Badge label="X" variant={variant} />)
      expect(container.firstChild.className).toMatch(variant)
    }
  )

  it('renderiza ícone à esquerda por padrão', () => {
    render(<Badge label="X" icon={<span data-testid="ic" />} />)
    expect(screen.getByTestId('ic')).toBeInTheDocument()
  })

  it('renderiza ícone à direita quando iconPosition=right', () => {
    render(
      <Badge label="X" icon={<span data-testid="ic" />} iconPosition="right" />
    )
    expect(screen.getByTestId('ic')).toBeInTheDocument()
  })

  it('não renderiza ícone quando não fornecido', () => {
    const { container } = render(<Badge label="X" />)
    expect(container.querySelector('[class*="icon"]')).not.toBeInTheDocument()
  })

  it('aplica estilos inline customizados', () => {
    render(
      <Badge
        label="X"
        color="red"
        backgroundColor="blue"
        borderRadius="4px"
        fontSize="12px"
        fontWeight="700"
        style={{ opacity: 0.8 }}
      />
    )
    const badge = screen.getByText('X')
    expect(badge.style.color).toBe('red')
    expect(badge.style.backgroundColor).toBe('blue')
    expect(badge.style.borderRadius).toBe('4px')
    expect(badge.style.fontSize).toBe('12px')
    expect(badge.style.fontWeight).toBe('700')
    expect(badge.style.opacity).toBe('0.8')
  })

  it('aplica className extra', () => {
    const { container } = render(<Badge label="X" className="extra" />)
    expect(container.firstChild.className).toContain('extra')
  })

  it('renderiza sem label definido', () => {
    const { container } = render(<Badge />)
    expect(container.firstChild).toBeInTheDocument()
  })
})
