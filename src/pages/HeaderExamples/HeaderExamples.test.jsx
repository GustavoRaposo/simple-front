import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, vi } from 'vitest'
import HeaderExamples from './HeaderExamples'

vi.mock('../../components/Header/Header', () => ({
  default: ({ title, navLinks = [], searchable, onSearch, actions, logo, logoAlt }) => (
    <div data-testid="header">
      {logo && typeof logo === 'string' && <img src={logo} alt={logoAlt || ''} />}
      {logo && typeof logo !== 'string' && <div>{logo}</div>}
      {title && <span>{title}</span>}
      {navLinks.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
      {searchable && (
        <input type="search" onChange={(e) => onSearch?.(e.target.value)} />
      )}
      {actions}
    </div>
  ),
}))

vi.mock('../../components/Button/Button', () => ({
  default: ({ children }) => <button>{children}</button>,
}))

function renderPage() {
  return render(
    <MemoryRouter>
      <HeaderExamples />
    </MemoryRouter>
  )
}

describe('HeaderExamples', () => {
  it('renderiza o título da página', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /^header$/i })).toBeInTheDocument()
  })

  it('exibe link de voltar para home', () => {
    renderPage()
    expect(screen.getByRole('link', { name: /voltar/i })).toHaveAttribute('href', '/')
  })

  it('exibe seção mínimo', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /mínimo/i })).toBeInTheDocument()
  })

  it('exibe seção logo como URL', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /logo como url/i })).toBeInTheDocument()
  })

  it('exibe seção logo como ReactNode', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /logo como reactnode/i })).toBeInTheDocument()
  })

  it('exibe seção de navegação', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /navegação/i })).toBeInTheDocument()
  })

  it('exibe seção de barra de busca', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /barra de busca/i })).toBeInTheDocument()
  })

  it('exibe seção de slot de actions', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /slot de actions/i })).toBeInTheDocument()
  })

  it('exibe seção sticky', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /sticky/i })).toBeInTheDocument()
  })

  it('exibe seção de altura', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /altura customizada/i })).toBeInTheDocument()
  })

  it('exibe seção de estilos de regiões', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /estilos de regiões/i })).toBeInTheDocument()
  })

  it('exibe tabela de referência de props', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /referência de props/i })).toBeInTheDocument()
    expect(screen.getAllByText('searchable').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('navLinkActiveStyle').length).toBeGreaterThanOrEqual(1)
  })

  it('exibe tabela do shape de navLink', () => {
    renderPage()
    expect(screen.getByRole('heading', { name: /shape de navlink/i })).toBeInTheDocument()
    expect(screen.getAllByText('active').length).toBeGreaterThanOrEqual(1)
  })

  it('exibe resultado da busca ao digitar e cobre callbacks onSearch', async () => {
    const user = userEvent.setup()
    renderPage()
    // digitar no primeiro input de busca (seção "Barra de busca") aciona setSearchQuery
    const inputs = screen.getAllByRole('searchbox')
    await user.type(inputs[0], 'r')
    expect(screen.getByText(/última busca/i)).toBeInTheDocument()
    // digitar nos outros inputs cobre os () => {} callbacks
    await user.type(inputs[1], 'r')
    await user.type(inputs[2], 'r')
  })
})
