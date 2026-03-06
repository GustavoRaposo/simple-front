import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Header from './Header'

const links = [
  { label: 'Início', href: '/', active: true },
  { label: 'Sobre', href: '/sobre', active: false },
  { label: 'Contato', href: '/contato' },
]

describe('Header', () => {
  // ── renderiza sem props ────────────────────────────────────────────────────
  it('renderiza sem props', () => {
    const { container } = render(<Header />)
    expect(container.firstChild).toBeInTheDocument()
  })

  // ── logo: string ──────────────────────────────────────────────────────────
  it('renderiza img quando logo é string', () => {
    render(<Header logo="https://example.com/logo.png" logoAlt="Logo" />)
    const img = screen.getByRole('img', { name: /logo/i })
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', 'https://example.com/logo.png')
  })

  it('usa logoAlt como atributo alt da img', () => {
    render(<Header logo="logo.png" logoAlt="Minha empresa" />)
    expect(screen.getByRole('img', { name: /minha empresa/i })).toBeInTheDocument()
  })

  it('usa alt vazio quando logoAlt não é fornecido', () => {
    const { container } = render(<Header logo="logo.png" />)
    expect(container.querySelector('img')).toHaveAttribute('alt', '')
  })

  it('aplica logoStyle à img', () => {
    render(<Header logo="logo.png" logoAlt="L" logoStyle={{ opacity: '0.5' }} />)
    expect(screen.getByRole('img', { name: /l/i }).style.opacity).toBe('0.5')
  })

  // ── logo: ReactNode ───────────────────────────────────────────────────────
  it('renderiza ReactNode quando logo não é string', () => {
    render(<Header logo={<svg data-testid="svg-logo" />} />)
    expect(screen.getByTestId('svg-logo')).toBeInTheDocument()
  })

  it('não renderiza img quando logo é ReactNode', () => {
    const { container } = render(<Header logo={<svg />} />)
    expect(container.querySelector('img')).not.toBeInTheDocument()
  })

  it('aplica logoStyle ao wrapper do logo ReactNode', () => {
    const { container } = render(
      <Header logo={<svg />} logoStyle={{ border: '1px solid red' }} />
    )
    const wrapper = container.querySelector('[class*="logo"]')
    expect(wrapper.style.border).toBe('1px solid red')
  })

  // ── logo ausente ──────────────────────────────────────────────────────────
  it('não renderiza logo quando prop logo está ausente', () => {
    const { container } = render(<Header title="App" />)
    expect(container.querySelector('img')).not.toBeInTheDocument()
    expect(container.querySelector('[class*="logo"]')).not.toBeInTheDocument()
  })

  // ── title ─────────────────────────────────────────────────────────────────
  it('renderiza title quando fornecido', () => {
    render(<Header title="Minha App" />)
    expect(screen.getByText('Minha App')).toBeInTheDocument()
  })

  it('não renderiza title quando ausente', () => {
    const { container } = render(<Header />)
    expect(container.querySelector('[class*="title"]')).not.toBeInTheDocument()
  })

  it('aplica titleStyle ao title', () => {
    render(<Header title="App" titleStyle={{ color: 'purple', fontSize: '2rem' }} />)
    const el = screen.getByText('App')
    expect(el.style.color).toBe('purple')
    expect(el.style.fontSize).toBe('2rem')
  })

  // ── navLinks ──────────────────────────────────────────────────────────────
  it('não renderiza nav quando navLinks está vazio', () => {
    const { container } = render(<Header />)
    expect(container.querySelector('nav')).not.toBeInTheDocument()
  })

  it('renderiza nav com os links fornecidos', () => {
    render(<Header navLinks={links} />)
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /início/i })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: /sobre/i })).toHaveAttribute('href', '/sobre')
  })

  it('aplica classe navLinkActive ao link com active=true', () => {
    const { container } = render(<Header navLinks={links} />)
    expect(container.querySelector('[class*="navLinkActive"]')).toBeInTheDocument()
  })

  it('não aplica navLinkActive a links sem active', () => {
    const { container } = render(<Header navLinks={[{ label: 'X', href: '/x' }]} />)
    expect(container.querySelector('[class*="navLinkActive"]')).not.toBeInTheDocument()
  })

  it('aplica navLinkStyle a todos os links', () => {
    render(<Header navLinks={links} navLinkStyle={{ fontWeight: '900' }} />)
    screen.getAllByRole('link').forEach((a) => {
      expect(a.style.fontWeight).toBe('900')
    })
  })

  it('aplica navLinkActiveStyle apenas ao link ativo', () => {
    render(
      <Header
        navLinks={links}
        navLinkStyle={{ color: 'gray' }}
        navLinkActiveStyle={{ color: 'blue' }}
      />
    )
    const active = screen.getByRole('link', { name: /início/i })
    const inactive = screen.getByRole('link', { name: /sobre/i })
    expect(active.style.color).toBe('blue')
    expect(inactive.style.color).toBe('gray')
  })

  it('aplica navStyle ao nav', () => {
    render(<Header navLinks={links} navStyle={{ gap: '2rem' }} />)
    expect(screen.getByRole('navigation').style.gap).toBe('2rem')
  })

  // ── searchable ────────────────────────────────────────────────────────────
  it('não renderiza formulário de busca quando searchable=false', () => {
    const { container } = render(<Header />)
    expect(container.querySelector('form')).not.toBeInTheDocument()
  })

  it('renderiza form[role=search] quando searchable=true', () => {
    render(<Header searchable />)
    expect(screen.getByRole('search')).toBeInTheDocument()
  })

  it('usa searchPlaceholder no input', () => {
    render(<Header searchable searchPlaceholder="Pesquisar produtos" />)
    expect(screen.getByPlaceholderText('Pesquisar produtos')).toBeInTheDocument()
  })

  it('usa placeholder padrão quando searchPlaceholder não é fornecido', () => {
    render(<Header searchable />)
    expect(screen.getByPlaceholderText('Buscar…')).toBeInTheDocument()
  })

  it('chama onSearch ao digitar no input', async () => {
    const user = userEvent.setup()
    const onSearch = vi.fn()
    render(<Header searchable onSearch={onSearch} />)
    await user.type(screen.getByRole('searchbox'), 'react')
    expect(onSearch).toHaveBeenCalledWith('react')
  })

  it('não lança erro ao digitar sem onSearch fornecido', async () => {
    const user = userEvent.setup()
    render(<Header searchable />)
    await user.type(screen.getByRole('searchbox'), 'ok')
    // sem erros é suficiente
  })

  it('chama onSearch ao submeter o formulário', () => {
    const onSearch = vi.fn()
    render(<Header searchable onSearch={onSearch} />)
    const input = screen.getByRole('searchbox')
    fireEvent.change(input, { target: { value: 'termo' } })
    fireEvent.submit(screen.getByRole('search'))
    expect(onSearch).toHaveBeenCalledWith('termo')
  })

  it('previne o comportamento padrão do submit', () => {
    const onSearch = vi.fn()
    render(<Header searchable onSearch={onSearch} />)
    const form = screen.getByRole('search')
    const event = new Event('submit', { bubbles: true, cancelable: true })
    form.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
  })

  it('não lança erro ao submeter sem onSearch fornecido', () => {
    render(<Header searchable />)
    fireEvent.submit(screen.getByRole('search'))
    // sem erros é suficiente
  })

  it('aplica searchStyle ao form', () => {
    render(<Header searchable searchStyle={{ background: 'lightyellow' }} />)
    expect(screen.getByRole('search').style.background).toBe('lightyellow')
  })

  // ── actions ───────────────────────────────────────────────────────────────
  it('não renderiza actions quando ausente', () => {
    const { container } = render(<Header />)
    expect(container.querySelector('[class*="actions"]')).not.toBeInTheDocument()
  })

  it('renderiza actions quando fornecido', () => {
    render(<Header actions={<button>Carrinho</button>} />)
    expect(screen.getByRole('button', { name: /carrinho/i })).toBeInTheDocument()
  })

  it('aplica actionsStyle ao wrapper de actions', () => {
    const { container } = render(
      <Header actions={<span>X</span>} actionsStyle={{ gap: '1rem' }} />
    )
    expect(container.querySelector('[class*="actions"]').style.gap).toBe('1rem')
  })

  // ── container ─────────────────────────────────────────────────────────────
  it('aplica sticky como position sticky com top 0', () => {
    const { container } = render(<Header sticky />)
    expect(container.firstChild.style.position).toBe('sticky')
    expect(container.firstChild.style.top).toBe('0px')
  })

  it('não aplica position sticky quando sticky=false', () => {
    const { container } = render(<Header />)
    expect(container.firstChild.style.position).toBe('')
  })

  it('aplica height ao container', () => {
    const { container } = render(<Header height="80px" />)
    expect(container.firstChild.style.height).toBe('80px')
  })

  it('aplica className extra ao container', () => {
    const { container } = render(<Header className="minha-classe" />)
    expect(container.firstChild.className).toContain('minha-classe')
  })

  it('aplica style inline ao container', () => {
    const { container } = render(<Header style={{ backgroundColor: 'navy' }} />)
    expect(container.firstChild.style.backgroundColor).toBe('navy')
  })
})
