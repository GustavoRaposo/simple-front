import { render, screen, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import Carousel from './Carousel'

const makeSlides = (n = 3) =>
  Array.from({ length: n }, (_, i) => ({
    image: `https://example.com/img${i}.jpg`,
    imageAlt: `Slide ${i + 1}`,
    title: `Título ${i + 1}`,
    description: `Descrição ${i + 1}`,
    textPosition: 'bottom-left',
  }))

describe('Carousel', () => {
  // ── slides vazio ──────────────────────────────────────────────────────────
  it('renderiza sem slides', () => {
    const { container } = render(<Carousel />)
    expect(container.firstChild).toBeInTheDocument()
    expect(container.querySelector('img')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  // ── slide com image ───────────────────────────────────────────────────────
  it('renderiza img quando slide tem image', () => {
    render(<Carousel slides={[{ image: 'https://example.com/a.jpg', imageAlt: 'Foto' }]} />)
    const img = screen.getByRole('img', { name: /foto/i })
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', 'https://example.com/a.jpg')
  })

  // ── slide com image sem imageAlt ─────────────────────────────────────────
  it('usa alt vazio quando imageAlt não é fornecido', () => {
    const { container } = render(
      <Carousel slides={[{ image: 'https://example.com/x.jpg' }]} />
    )
    const img = container.querySelector('img')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('alt', '')
  })

  // ── slide sem image ───────────────────────────────────────────────────────
  it('não renderiza img quando slide não tem image', () => {
    render(<Carousel slides={[{ title: 'Só texto' }]} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  // ── slide com title e description ─────────────────────────────────────────
  it('renderiza title e description no overlay', () => {
    render(
      <Carousel
        slides={[{ title: 'Meu Título', description: 'Minha Descrição' }]}
      />
    )
    expect(screen.getByText('Meu Título')).toBeInTheDocument()
    expect(screen.getByText('Minha Descrição')).toBeInTheDocument()
  })

  // ── slide sem overlay algum ───────────────────────────────────────────────
  it('slide sem title, description e content não renderiza overlay', () => {
    const { container } = render(<Carousel slides={[{}]} />)
    expect(container.querySelector('[class*="overlay"]')).not.toBeInTheDocument()
    expect(container.querySelector('[class*="slideContent"]')).not.toBeInTheDocument()
  })

  // ── slide com content (ReactNode) ─────────────────────────────────────────
  it('renderiza content ReactNode quando fornecido', () => {
    const slides = [{ content: <div data-testid="custom-content">Customizado</div> }]
    render(<Carousel slides={slides} />)
    expect(screen.getByTestId('custom-content')).toBeInTheDocument()
  })

  it('content substitui title/description', () => {
    const slides = [
      {
        title: 'Não deve aparecer',
        content: <div data-testid="node">Node</div>,
      },
    ]
    render(<Carousel slides={slides} />)
    expect(screen.getByTestId('node')).toBeInTheDocument()
    expect(screen.queryByText('Não deve aparecer')).not.toBeInTheDocument()
  })

  // ── textPosition: todas as 7 posições ────────────────────────────────────
  it.each([
    ['top-left', 'textTopLeft'],
    ['top-center', 'textTopCenter'],
    ['top-right', 'textTopRight'],
    ['center', 'textCenter'],
    ['bottom-left', 'textBottomLeft'],
    ['bottom-center', 'textBottomCenter'],
    ['bottom-right', 'textBottomRight'],
  ])('aplica classe %s para textPosition="%s"', (position, cssClass) => {
    const { container } = render(
      <Carousel slides={[{ title: 'T', textPosition: position }]} />
    )
    expect(container.querySelector(`[class*="${cssClass}"]`)).toBeInTheDocument()
  })

  // ── textPosition indefinida → default bottom-left ─────────────────────────
  it('usa textBottomLeft como default quando textPosition é indefinida', () => {
    const { container } = render(
      <Carousel slides={[{ title: 'T', textPosition: undefined }]} />
    )
    expect(container.querySelector('[class*="textBottomLeft"]')).toBeInTheDocument()
  })

  it('usa textBottomLeft como default quando textPosition é inválida', () => {
    const { container } = render(
      <Carousel slides={[{ title: 'T', textPosition: 'invalid-value' }]} />
    )
    expect(container.querySelector('[class*="textBottomLeft"]')).toBeInTheDocument()
  })

  // ── showArrows=false ──────────────────────────────────────────────────────
  it('não renderiza setas quando showArrows=false', () => {
    render(<Carousel slides={makeSlides()} showArrows={false} />)
    expect(screen.queryByRole('button', { name: /slide anterior/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /próximo slide/i })).not.toBeInTheDocument()
  })

  // ── showDots=false ────────────────────────────────────────────────────────
  it('não renderiza dots quando showDots=false', () => {
    render(<Carousel slides={makeSlides()} showDots={false} />)
    expect(screen.queryByRole('button', { name: /ir para slide/i })).not.toBeInTheDocument()
  })

  // ── total <= 1 → sem setas nem dots ───────────────────────────────────────
  it('não renderiza setas nem dots quando há apenas 1 slide', () => {
    render(<Carousel slides={[{ title: 'Único' }]} />)
    expect(screen.queryByRole('button', { name: /slide anterior/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /ir para slide/i })).not.toBeInTheDocument()
  })

  // ── navegação: clique prev/next/dot ──────────────────────────────────────
  it('clique em next incrementa slide', async () => {
    const user = userEvent.setup()
    const { container } = render(<Carousel slides={makeSlides(3)} />)
    const track = container.querySelector('[class*="track"]')
    expect(track.style.transform).toBe('translateX(-0%)')
    await user.click(screen.getByRole('button', { name: /próximo slide/i }))
    expect(track.style.transform).toBe('translateX(-100%)')
  })

  it('clique em prev decrementa slide quando slide > 0', async () => {
    const user = userEvent.setup()
    const { container } = render(<Carousel slides={makeSlides(3)} />)
    const track = container.querySelector('[class*="track"]')
    await user.click(screen.getByRole('button', { name: /próximo slide/i }))
    expect(track.style.transform).toBe('translateX(-100%)')
    await user.click(screen.getByRole('button', { name: /slide anterior/i }))
    expect(track.style.transform).toBe('translateX(-0%)')
  })

  it('clique em prev quando slide=0 e loop=true vai para o último', async () => {
    const user = userEvent.setup()
    const { container } = render(<Carousel slides={makeSlides(3)} loop={true} />)
    const track = container.querySelector('[class*="track"]')
    await user.click(screen.getByRole('button', { name: /slide anterior/i }))
    expect(track.style.transform).toBe('translateX(-200%)')
  })

  it('clique em prev quando slide=0 e loop=false permanece em 0', async () => {
    const user = userEvent.setup()
    const { container } = render(<Carousel slides={makeSlides(3)} loop={false} />)
    const track = container.querySelector('[class*="track"]')
    await user.click(screen.getByRole('button', { name: /slide anterior/i }))
    expect(track.style.transform).toBe('translateX(-0%)')
  })

  it('clique em next no último slide e loop=true vai para 0', async () => {
    const user = userEvent.setup()
    const { container } = render(<Carousel slides={makeSlides(3)} loop={true} />)
    const track = container.querySelector('[class*="track"]')
    const nextBtn = screen.getByRole('button', { name: /próximo slide/i })
    await user.click(nextBtn)
    await user.click(nextBtn)
    expect(track.style.transform).toBe('translateX(-200%)')
    await user.click(nextBtn)
    expect(track.style.transform).toBe('translateX(-0%)')
  })

  it('clique em next no último slide e loop=false permanece no último', async () => {
    const user = userEvent.setup()
    const { container } = render(<Carousel slides={makeSlides(3)} loop={false} />)
    const track = container.querySelector('[class*="track"]')
    const nextBtn = screen.getByRole('button', { name: /próximo slide/i })
    await user.click(nextBtn)
    await user.click(nextBtn)
    expect(track.style.transform).toBe('translateX(-200%)')
    await user.click(nextBtn)
    expect(track.style.transform).toBe('translateX(-200%)')
  })

  it('clique em dot navega para o slide correto', async () => {
    const user = userEvent.setup()
    const { container } = render(<Carousel slides={makeSlides(3)} />)
    const track = container.querySelector('[class*="track"]')
    await user.click(screen.getByRole('button', { name: /ir para slide 3/i }))
    expect(track.style.transform).toBe('translateX(-200%)')
  })

  // ── autoPlay ──────────────────────────────────────────────────────────────
  describe('autoPlay', () => {
    beforeEach(() => { vi.useFakeTimers() })
    afterEach(() => { vi.useRealTimers() })

    it('avança slide após interval e volta ao início com loop=true', () => {
      const { container } = render(
        <Carousel slides={makeSlides(2)} autoPlay={true} interval={500} loop={true} />
      )
      const track = container.querySelector('[class*="track"]')
      expect(track.style.transform).toBe('translateX(-0%)')
      act(() => { vi.advanceTimersByTime(500) })
      expect(track.style.transform).toBe('translateX(-100%)')
      // está no último slide (1 de 2); próximo tick deve voltar ao 0
      act(() => { vi.advanceTimersByTime(500) })
      expect(track.style.transform).toBe('translateX(-0%)')
    })

    it('não avança além do último slide quando autoPlay=true e loop=false', () => {
      const { container } = render(
        <Carousel slides={makeSlides(2)} autoPlay={true} interval={500} loop={false} />
      )
      const track = container.querySelector('[class*="track"]')
      act(() => { vi.advanceTimersByTime(500) })
      expect(track.style.transform).toBe('translateX(-100%)')
      act(() => { vi.advanceTimersByTime(500) })
      // loop=false: permanece no último
      expect(track.style.transform).toBe('translateX(-100%)')
    })

    it('não instala timer quando autoPlay=false', () => {
      const spy = vi.spyOn(global, 'setInterval')
      render(<Carousel slides={makeSlides(3)} autoPlay={false} />)
      expect(spy).not.toHaveBeenCalled()
      spy.mockRestore()
    })

    it('não instala timer quando slides está vazio', () => {
      const spy = vi.spyOn(global, 'setInterval')
      render(<Carousel slides={[]} autoPlay={true} />)
      expect(spy).not.toHaveBeenCalled()
      spy.mockRestore()
    })
  })

  // ── props de layout ───────────────────────────────────────────────────────
  it('aplica height ao container', () => {
    const { container } = render(
      <Carousel slides={makeSlides()} height="300px" />
    )
    expect(container.firstChild.style.height).toBe('300px')
  })

  it('aplica className extra ao container', () => {
    const { container } = render(
      <Carousel slides={makeSlides()} className="minha-classe" />
    )
    expect(container.firstChild.className).toContain('minha-classe')
  })

  it('aplica style inline ao container', () => {
    const { container } = render(
      <Carousel slides={makeSlides()} style={{ border: '2px solid red' }} />
    )
    expect(container.firstChild.style.border).toBe('2px solid red')
  })

  it('aplica arrowColor às setas', () => {
    render(<Carousel slides={makeSlides()} arrowColor="#ff0000" />)
    const prev = screen.getByRole('button', { name: /slide anterior/i })
    const next = screen.getByRole('button', { name: /próximo slide/i })
    expect(prev.style.color).toBe('rgb(255, 0, 0)')
    expect(next.style.color).toBe('rgb(255, 0, 0)')
  })

  it('aplica dotColor aos dots', () => {
    render(<Carousel slides={makeSlides()} dotColor="#00ff00" />)
    const dots = screen.getAllByRole('button', { name: /ir para slide/i })
    dots.forEach((dot) => {
      expect(dot.style.backgroundColor).toBe('rgb(0, 255, 0)')
    })
  })

  it('aplica titleStyle ao título de cada slide', () => {
    const slides = [{ title: 'Título' }]
    render(
      <Carousel
        slides={slides}
        titleStyle={{ color: 'red', fontSize: '2rem', fontWeight: 'bold', fontStyle: 'italic', fontFamily: 'serif' }}
      />
    )
    const title = screen.getByText('Título')
    expect(title.style.color).toBe('red')
    expect(title.style.fontSize).toBe('2rem')
    expect(title.style.fontWeight).toBe('bold')
    expect(title.style.fontStyle).toBe('italic')
    expect(title.style.fontFamily).toBe('serif')
  })

  it('aplica descriptionStyle à descrição de cada slide', () => {
    const slides = [{ description: 'Desc' }]
    render(
      <Carousel
        slides={slides}
        descriptionStyle={{ color: 'blue', fontSize: '1rem', fontWeight: 'normal', fontStyle: 'italic', fontFamily: 'monospace' }}
      />
    )
    const desc = screen.getByText('Desc')
    expect(desc.style.color).toBe('blue')
    expect(desc.style.fontSize).toBe('1rem')
    expect(desc.style.fontWeight).toBe('normal')
    expect(desc.style.fontStyle).toBe('italic')
    expect(desc.style.fontFamily).toBe('monospace')
  })
})
