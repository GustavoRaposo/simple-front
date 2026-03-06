import { Link } from 'react-router-dom'
import Carousel from '../../components/Carousel/Carousel'
import Card from '../../components/Card/Card'
import styles from './CarouselExamples.module.css'

// ── dados reutilizáveis ───────────────────────────────────────────────────────

const baseSlides = [
  {
    image: 'https://placehold.co/800x360/2563eb/ffffff?text=Slide+1',
    imageAlt: 'Slide 1',
    title: 'Primeiro Slide',
    description: 'Descrição do primeiro slide',
    textPosition: 'bottom-left',
  },
  {
    image: 'https://placehold.co/800x360/16a34a/ffffff?text=Slide+2',
    imageAlt: 'Slide 2',
    title: 'Segundo Slide',
    description: 'Descrição do segundo slide',
    textPosition: 'bottom-left',
  },
  {
    image: 'https://placehold.co/800x360/dc2626/ffffff?text=Slide+3',
    imageAlt: 'Slide 3',
    title: 'Terceiro Slide',
    description: 'Descrição do terceiro slide',
    textPosition: 'bottom-left',
  },
]

const textPositionSlides = [
  { image: 'https://placehold.co/800x360/1e3a5f/ffffff?text=', imageAlt: 'top-left',     title: 'top-left',     description: 'textPosition: "top-left"',     textPosition: 'top-left' },
  { image: 'https://placehold.co/800x360/1e3a5f/ffffff?text=', imageAlt: 'top-center',   title: 'top-center',   description: 'textPosition: "top-center"',   textPosition: 'top-center' },
  { image: 'https://placehold.co/800x360/1e3a5f/ffffff?text=', imageAlt: 'top-right',    title: 'top-right',    description: 'textPosition: "top-right"',    textPosition: 'top-right' },
  { image: 'https://placehold.co/800x360/1e3a5f/ffffff?text=', imageAlt: 'center',       title: 'center',       description: 'textPosition: "center"',       textPosition: 'center' },
  { image: 'https://placehold.co/800x360/1e3a5f/ffffff?text=', imageAlt: 'bottom-left',  title: 'bottom-left',  description: 'textPosition: "bottom-left"',  textPosition: 'bottom-left' },
  { image: 'https://placehold.co/800x360/1e3a5f/ffffff?text=', imageAlt: 'bottom-center',title: 'bottom-center',description: 'textPosition: "bottom-center"',textPosition: 'bottom-center' },
  { image: 'https://placehold.co/800x360/1e3a5f/ffffff?text=', imageAlt: 'bottom-right', title: 'bottom-right', description: 'textPosition: "bottom-right"', textPosition: 'bottom-right' },
]

const lightSlides = [
  {
    image: 'https://placehold.co/800x360/e5e7eb/111827?text=Slide+1',
    imageAlt: 'Slide claro 1',
    title: 'Slide com fundo claro',
    description: 'Use arrowColor e dotColor escuros para contraste',
    textPosition: 'bottom-left',
  },
  {
    image: 'https://placehold.co/800x360/fef9c3/111827?text=Slide+2',
    imageAlt: 'Slide claro 2',
    title: 'Segundo slide claro',
    description: 'Cor das setas e dots configurável',
    textPosition: 'bottom-left',
  },
]

const cardSlides = [
  {
    image: 'https://placehold.co/800x360/7c3aed/ffffff?text=',
    imageAlt: 'Fundo roxo',
    content: (
      <Card variant="elevated" title="Card como conteúdo" subtitle="prop: content (ReactNode)" style={{ minWidth: '260px' }}>
        <p>O content substitui title e description do slide.</p>
      </Card>
    ),
  },
  {
    image: 'https://placehold.co/800x360/0891b2/ffffff?text=',
    imageAlt: 'Fundo ciano',
    content: (
      <Card variant="outlined" title="Outro Card" subtitle="Qualquer ReactNode funciona" style={{ minWidth: '260px' }}>
        <p>Use para layouts mais ricos dentro do carousel.</p>
      </Card>
    ),
  },
]

// ── prop docs ─────────────────────────────────────────────────────────────────

const propDocs = [
  { prop: 'slides',            type: 'Slide[]',  default: '[]',      description: 'Array de slides' },
  { prop: 'autoPlay',          type: 'bool',     default: 'false',   description: 'Avança automaticamente' },
  { prop: 'interval',          type: 'number',   default: '4000',    description: 'Intervalo do auto-play em ms' },
  { prop: 'loop',              type: 'bool',     default: 'true',    description: 'Volta ao início ao chegar no fim' },
  { prop: 'showArrows',        type: 'bool',     default: 'true',    description: 'Exibe botões prev/next' },
  { prop: 'showDots',          type: 'bool',     default: 'true',    description: 'Exibe indicadores de slide' },
  { prop: 'arrowColor',        type: 'string',   default: '"#fff"',  description: 'Cor das setas de navegação' },
  { prop: 'dotColor',          type: 'string',   default: '"#fff"',  description: 'Cor dos indicadores de slide (dots)' },
  { prop: 'titleStyle',        type: 'object',   default: '{}',      description: 'Estilos inline do título: color, fontSize, fontWeight, fontStyle, fontFamily…' },
  { prop: 'descriptionStyle',  type: 'object',   default: '{}',      description: 'Estilos inline da descrição: color, fontSize, fontWeight, fontStyle, fontFamily…' },
  { prop: 'height',            type: 'string',   default: '"400px"', description: 'Altura do carousel' },
  { prop: 'className',         type: 'string',   default: '""',      description: 'Classe CSS extra no container' },
  { prop: 'style',             type: 'object',   default: '{}',      description: 'Estilos inline extras no container' },
]

const slideDocs = [
  { prop: 'image',        type: 'string',    description: 'URL da imagem de fundo' },
  { prop: 'imageAlt',     type: 'string',    description: 'Texto alternativo da imagem' },
  { prop: 'title',        type: 'string',    description: 'Título do overlay de texto' },
  { prop: 'description',  type: 'string',    description: 'Descrição do overlay de texto' },
  { prop: 'textPosition', type: 'string',    description: '"top-left" | "top-center" | "top-right" | "center" | "bottom-left" | "bottom-center" | "bottom-right"' },
  { prop: 'content',      type: 'ReactNode', description: 'Conteúdo customizado — substitui title e description' },
]

// ── page ──────────────────────────────────────────────────────────────────────

function CarouselExamples() {
  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Voltar</Link>
      <h1>Carousel</h1>

      {/* ── padrão ──────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Padrão</h2>
        <p className={styles.desc}>Carousel com todas as props no valor padrão.</p>
        <Carousel slides={baseSlides} height="280px" />
      </section>

      {/* ── posições de texto ────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Posições de texto (textPosition)</h2>
        <p className={styles.desc}>
          Navegue pelos 7 slides para ver cada valor de <code>textPosition</code>.
        </p>
        <Carousel slides={textPositionSlides} height="280px" />
      </section>

      {/* ── arrowColor ───────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Cor das setas (arrowColor)</h2>
        <p className={styles.desc}>
          <code>arrowColor=&quot;#111827&quot;</code> — útil quando o fundo do slide é claro.
        </p>
        <Carousel slides={lightSlides} height="280px" arrowColor="#111827" dotColor="#111827" />
      </section>

      {/* ── dotColor ─────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Cor dos dots (dotColor)</h2>
        <p className={styles.desc}>
          <code>dotColor=&quot;#facc15&quot;</code> — cor aplicada a todos os indicadores; o dot ativo fica em opacidade total.
        </p>
        <Carousel slides={baseSlides} height="280px" dotColor="#facc15" />
      </section>

      {/* ── titleStyle ───────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Estilo do título (titleStyle)</h2>
        <p className={styles.desc}>
          Controla <code>color</code>, <code>fontSize</code>, <code>fontWeight</code>, <code>fontStyle</code> e <code>fontFamily</code> do título.
        </p>
        <Carousel
          slides={baseSlides}
          height="280px"
          titleStyle={{ color: '#fde047', fontSize: '2rem', fontWeight: '800', fontStyle: 'italic', fontFamily: 'Georgia, serif' }}
        />
      </section>

      {/* ── descriptionStyle ─────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Estilo da descrição (descriptionStyle)</h2>
        <p className={styles.desc}>
          Controla <code>color</code>, <code>fontSize</code>, <code>fontWeight</code>, <code>fontStyle</code> e <code>fontFamily</code> da descrição.
        </p>
        <Carousel
          slides={baseSlides}
          height="280px"
          descriptionStyle={{ color: '#86efac', fontSize: '1.125rem', fontWeight: 'normal', fontStyle: 'italic', fontFamily: 'monospace' }}
        />
      </section>

      {/* ── titleStyle + descriptionStyle juntos ─────────────────────────── */}
      <section className={styles.section}>
        <h2>Título e descrição estilizados juntos</h2>
        <p className={styles.desc}>
          Combinação de <code>titleStyle</code> e <code>descriptionStyle</code>.
        </p>
        <Carousel
          slides={baseSlides}
          height="280px"
          titleStyle={{ color: '#f97316', fontSize: '1.75rem', fontWeight: '700', fontFamily: 'sans-serif' }}
          descriptionStyle={{ color: '#fed7aa', fontSize: '0.9rem', fontStyle: 'italic' }}
        />
      </section>

      {/* ── autoPlay ─────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Auto-play (autoPlay + interval)</h2>
        <p className={styles.desc}>
          <code>autoPlay=&#123;true&#125;</code> <code>interval=&#123;2000&#125;</code> — avança automaticamente a cada 2 s.
        </p>
        <Carousel slides={baseSlides} height="280px" autoPlay interval={2000} />
      </section>

      {/* ── loop=false ───────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Sem loop (loop=false)</h2>
        <p className={styles.desc}>
          A navegação para ao chegar no primeiro ou no último slide.
        </p>
        <Carousel slides={baseSlides} height="280px" loop={false} />
      </section>

      {/* ── showArrows=false ─────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Sem setas (showArrows=false)</h2>
        <p className={styles.desc}>
          Navegação apenas pelos dots ou via auto-play.
        </p>
        <Carousel slides={baseSlides} height="280px" showArrows={false} />
      </section>

      {/* ── showDots=false ───────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Sem dots (showDots=false)</h2>
        <p className={styles.desc}>
          Indicadores de posição removidos.
        </p>
        <Carousel slides={baseSlides} height="280px" showDots={false} />
      </section>

      {/* ── height ───────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Altura (height)</h2>
        <p className={styles.desc}>
          <code>height=&quot;180px&quot;</code> — aceita qualquer valor CSS válido.
        </p>
        <Carousel slides={baseSlides} height="180px" />
      </section>

      {/* ── style ────────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Estilo do container (style)</h2>
        <p className={styles.desc}>
          <code>style=&#123;&#123; borderRadius: &apos;1rem&apos;, overflow: &apos;hidden&apos; &#125;&#125;</code>
        </p>
        <Carousel slides={baseSlides} height="280px" style={{ borderRadius: '1rem', overflow: 'hidden' }} />
      </section>

      {/* ── content ReactNode ────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Conteúdo customizado (content)</h2>
        <p className={styles.desc}>
          Quando o slide tem <code>content</code> (ReactNode), ele substitui <code>title</code> e <code>description</code>.
        </p>
        <Carousel slides={cardSlides} height="280px" />
      </section>

      {/* ── referência de props ───────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Referência de props</h2>
        <table className={styles.table}>
          <thead>
            <tr><th>Prop</th><th>Tipo</th><th>Padrão</th><th>Descrição</th></tr>
          </thead>
          <tbody>
            {propDocs.map((p) => (
              <tr key={p.prop}>
                <td><code>{p.prop}</code></td>
                <td><code>{p.type}</code></td>
                <td><code>{p.default}</code></td>
                <td>{p.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ── shape do slide ───────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Shape do Slide</h2>
        <table className={styles.table}>
          <thead>
            <tr><th>Campo</th><th>Tipo</th><th>Descrição</th></tr>
          </thead>
          <tbody>
            {slideDocs.map((p) => (
              <tr key={p.prop}>
                <td><code>{p.prop}</code></td>
                <td><code>{p.type}</code></td>
                <td>{p.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}

export default CarouselExamples
