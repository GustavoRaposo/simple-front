import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header'
import Button from '../../components/Button/Button'
import styles from './HeaderExamples.module.css'

// ── dados ──────────────────────────────────────────────────────────────────

const navLinks = [
  { label: 'Início', href: '#inicio', active: true },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contato', href: '#contato' },
]

// ── prop docs ──────────────────────────────────────────────────────────────

const propDocs = [
  { prop: 'logo',               type: 'string | ReactNode', default: 'undefined', description: 'Imagem (URL) ou elemento React como logo' },
  { prop: 'logoAlt',            type: 'string',   default: '""',         description: 'Texto alternativo do logo (quando URL)' },
  { prop: 'title',              type: 'string',   default: 'undefined',  description: 'Texto do título ao lado do logo' },
  { prop: 'navLinks',           type: 'NavLink[]',default: '[]',         description: 'Array de links de navegação' },
  { prop: 'searchable',         type: 'bool',     default: 'false',      description: 'Exibe a barra de busca' },
  { prop: 'onSearch',           type: 'function', default: 'undefined',  description: 'Callback chamado ao digitar ou submeter a busca' },
  { prop: 'searchPlaceholder',  type: 'string',   default: '"Buscar…"',  description: 'Placeholder do campo de busca' },
  { prop: 'actions',            type: 'ReactNode',default: 'undefined',  description: 'Slot à direita para botões, avatar, etc.' },
  { prop: 'logoStyle',          type: 'object',   default: '{}',         description: 'Estilos inline do logo' },
  { prop: 'titleStyle',         type: 'object',   default: '{}',         description: 'Estilos inline do título' },
  { prop: 'navStyle',           type: 'object',   default: '{}',         description: 'Estilos inline do <nav>' },
  { prop: 'navLinkStyle',       type: 'object',   default: '{}',         description: 'Estilos inline de todos os links' },
  { prop: 'navLinkActiveStyle', type: 'object',   default: '{}',         description: 'Estilos inline adicionais do link ativo' },
  { prop: 'searchStyle',        type: 'object',   default: '{}',         description: 'Estilos inline do form de busca' },
  { prop: 'actionsStyle',       type: 'object',   default: '{}',         description: 'Estilos inline do wrapper de actions' },
  { prop: 'sticky',             type: 'bool',     default: 'false',      description: 'Fixa o header no topo (position: sticky)' },
  { prop: 'height',             type: 'string',   default: 'undefined',  description: 'Altura do header (qualquer valor CSS)' },
  { prop: 'className',          type: 'string',   default: '""',         description: 'Classe CSS extra no container' },
  { prop: 'style',              type: 'object',   default: '{}',         description: 'Estilos inline extras no container' },
]

const navLinkDocs = [
  { prop: 'label',  type: 'string', description: 'Texto exibido no link' },
  { prop: 'href',   type: 'string', description: 'URL do link' },
  { prop: 'active', type: 'bool',   description: 'Marca o link como ativo (destaque visual)' },
]

// ── página ─────────────────────────────────────────────────────────────────

function HeaderExamples() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Voltar</Link>
      <h1>Header</h1>

      {/* ── mínimo ──────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Mínimo (apenas title)</h2>
        <p className={styles.desc}>Só a prop <code>title</code>. Todas as outras regiões ficam ocultas.</p>
        <div className={styles.preview}>
          <Header title="Minha App" height="56px" />
        </div>
      </section>

      {/* ── logo como URL ───────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Logo como URL (string)</h2>
        <p className={styles.desc}>
          Quando <code>logo</code> é uma string, renderiza um <code>&lt;img&gt;</code>.
          Use <code>logoAlt</code> para acessibilidade.
        </p>
        <div className={styles.preview}>
          <Header
            logo="https://placehold.co/80x32/2563eb/ffffff?text=Logo"
            logoAlt="Logo da empresa"
            title="Minha App"
            height="56px"
          />
        </div>
      </section>

      {/* ── logo como ReactNode ──────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Logo como ReactNode</h2>
        <p className={styles.desc}>
          Qualquer ReactNode é aceito — útil para SVGs inline ou componentes.
        </p>
        <div className={styles.preview}>
          <Header
            logo={
              <svg width="32" height="32" viewBox="0 0 32 32" aria-label="Logo SVG">
                <circle cx="16" cy="16" r="16" fill="#2563eb" />
                <text x="16" y="21" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="bold">A</text>
              </svg>
            }
            title="Minha App"
            height="56px"
          />
        </div>
      </section>

      {/* ── navLinks ────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Navegação (navLinks)</h2>
        <p className={styles.desc}>
          Array de <code>{'{ label, href, active? }'}</code>.
          O link com <code>active: true</code> recebe destaque visual.
        </p>
        <div className={styles.preview}>
          <Header title="App" navLinks={navLinks} height="56px" />
        </div>
      </section>

      {/* ── searchable ──────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Barra de busca (searchable + onSearch)</h2>
        <p className={styles.desc}>
          <code>searchable</code> exibe o campo. <code>onSearch</code> recebe o valor a cada digitação e no submit.
          {searchQuery && <> Última busca: <strong>{searchQuery}</strong></>}
        </p>
        <div className={styles.preview}>
          <Header
            title="App"
            navLinks={navLinks}
            searchable
            searchPlaceholder="Buscar produtos…"
            onSearch={setSearchQuery}
            height="56px"
          />
        </div>
      </section>

      {/* ── actions ─────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Slot de actions</h2>
        <p className={styles.desc}>
          <code>actions</code> aceita qualquer ReactNode — botões, avatar, badge de carrinho, etc.
        </p>
        <div className={styles.preview}>
          <Header
            title="App"
            navLinks={navLinks}
            searchable
            onSearch={() => {}}
            actions={
              <>
                <Button variant="ghost" size="sm">Entrar</Button>
                <Button size="sm">Cadastrar</Button>
              </>
            }
            height="56px"
          />
        </div>
      </section>

      {/* ── sticky ──────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Sticky (sticky=true)</h2>
        <p className={styles.desc}>
          <code>sticky</code> aplica <code>position: sticky; top: 0</code> ao container.
          Role o conteúdo abaixo para ver o efeito.
        </p>
        <div className={styles.stickyWrap}>
          <Header title="Header Sticky" navLinks={navLinks} sticky height="48px" />
          <div className={styles.stickyContent}>
            Role este conteúdo para ver o header fixo no topo do contêiner.
          </div>
        </div>
      </section>

      {/* ── height ──────────────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Altura customizada (height)</h2>
        <p className={styles.desc}>
          <code>height=&quot;80px&quot;</code> — aceita qualquer valor CSS válido.
        </p>
        <div className={styles.preview}>
          <Header title="Header Alto" navLinks={navLinks} height="80px" />
        </div>
      </section>

      {/* ── estilos de regiões ──────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Estilos de regiões</h2>
        <p className={styles.desc}>
          Cada região tem sua própria prop de estilo:
          <code>logoStyle</code>, <code>titleStyle</code>, <code>navStyle</code>,
          <code>navLinkStyle</code>, <code>navLinkActiveStyle</code>,
          <code>searchStyle</code>, <code>actionsStyle</code>.
        </p>
        <div className={styles.preview}>
          <Header
            logo="https://placehold.co/80x32/f97316/ffffff?text=Logo"
            logoAlt="Logo"
            logoStyle={{ borderRadius: '6px' }}
            title="Estilizado"
            titleStyle={{ color: '#f97316', fontFamily: 'Georgia, serif', fontSize: '1.25rem' }}
            navLinks={navLinks}
            navStyle={{ gap: '0.5rem' }}
            navLinkStyle={{ color: '#374151', fontWeight: '600' }}
            navLinkActiveStyle={{ color: '#f97316', backgroundColor: '#fff7ed' }}
            searchable
            onSearch={() => {}}
            searchStyle={{ background: '#fff7ed', borderRadius: '0.5rem', padding: '0.25rem' }}
            actions={<Button size="sm" variant="ghost">Menu</Button>}
            actionsStyle={{ gap: '1rem' }}
            style={{ backgroundColor: '#fffbeb', borderBottom: '2px solid #f97316' }}
            height="60px"
          />
        </div>
      </section>

      {/* ── referência de props ──────────────────────────────────────────── */}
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

      {/* ── shape de navLink ────────────────────────────────────────────── */}
      <section className={styles.section}>
        <h2>Shape de NavLink</h2>
        <table className={styles.table}>
          <thead>
            <tr><th>Campo</th><th>Tipo</th><th>Descrição</th></tr>
          </thead>
          <tbody>
            {navLinkDocs.map((p) => (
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

export default HeaderExamples
