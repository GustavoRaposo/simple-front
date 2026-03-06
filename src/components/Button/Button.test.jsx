import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Button from './Button'

describe('Button', () => {
  it('renderiza o texto filho', () => {
    render(<Button>Salvar</Button>)
    expect(screen.getByRole('button', { name: /salvar/i })).toBeInTheDocument()
  })

  it('chama onClick ao ser clicado', async () => {
    const user = userEvent.setup()
    const handler = vi.fn()
    render(<Button onClick={handler}>Clique</Button>)
    await user.click(screen.getByRole('button'))
    expect(handler).toHaveBeenCalledTimes(1)
  })

  it('fica desabilitado quando disabled=true', () => {
    render(<Button disabled>Ok</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('fica desabilitado e exibe spinner quando loading=true', () => {
    render(<Button loading>Ok</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toBeDisabled()
    expect(btn.querySelector('[aria-hidden="true"]')).toBeInTheDocument()
  })

  it('não chama onClick enquanto loading', async () => {
    const user = userEvent.setup()
    const handler = vi.fn()
    render(<Button loading onClick={handler}>Ok</Button>)
    await user.click(screen.getByRole('button'))
    expect(handler).not.toHaveBeenCalled()
  })

  it.each(['primary', 'secondary', 'ghost', 'danger'])(
    'aplica variant %s',
    (variant) => {
      const { container } = render(<Button variant={variant}>X</Button>)
      expect(container.firstChild.className).toMatch(variant)
    }
  )

  it.each(['sm', 'md', 'lg'])('aplica size %s', (size) => {
    const { container } = render(<Button size={size}>X</Button>)
    expect(container.firstChild.className).toMatch(size)
  })

  it('aplica fullWidth', () => {
    const { container } = render(<Button fullWidth>X</Button>)
    expect(container.firstChild.className).toMatch('fullWidth')
  })

  it('aplica rounded', () => {
    const { container } = render(<Button rounded>X</Button>)
    expect(container.firstChild.className).toMatch('rounded')
  })

  it('renderiza ícone à esquerda por padrão', () => {
    render(<Button icon={<span data-testid="ic" />}>Texto</Button>)
    expect(screen.getByTestId('ic')).toBeInTheDocument()
  })

  it('renderiza ícone à direita quando iconPosition=right', () => {
    render(
      <Button icon={<span data-testid="ic" />} iconPosition="right">
        Texto
      </Button>
    )
    expect(screen.getByTestId('ic')).toBeInTheDocument()
  })

  it('não renderiza ícone enquanto loading', () => {
    render(
      <Button loading icon={<span data-testid="ic" />}>
        Texto
      </Button>
    )
    expect(screen.queryByTestId('ic')).not.toBeInTheDocument()
  })

  it('aplica estilos inline customizados', () => {
    render(
      <Button
        borderRadius="8px"
        borderColor="red"
        backgroundColor="blue"
        textColor="white"
        fontFamily="monospace"
        fontSize="14px"
        fontWeight="700"
        style={{ opacity: 0.9 }}
      >
        Estiloso
      </Button>
    )
    const btn = screen.getByRole('button')
    expect(btn.style.borderRadius).toBe('8px')
    expect(btn.style.borderColor).toBe('red')
    expect(btn.style.backgroundColor).toBe('blue')
    expect(btn.style.color).toBe('white')
    expect(btn.style.fontFamily).toBe('monospace')
    expect(btn.style.fontSize).toBe('14px')
    expect(btn.style.fontWeight).toBe('700')
    expect(btn.style.opacity).toBe('0.9')
  })

  it('aplica className extra', () => {
    const { container } = render(<Button className="extra">X</Button>)
    expect(container.firstChild.className).toContain('extra')
  })
})
