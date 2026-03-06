import { Link } from 'react-router-dom'
import Card from '../../components/Card/Card'
import Button from '../../components/Button/Button'
import styles from './CardExamples.module.css'

const propDocs = [
  { prop: 'title', type: 'string', default: 'undefined', description: 'Título do card' },
  { prop: 'subtitle', type: 'string', default: 'undefined', description: 'Subtítulo/descrição curta' },
  { prop: 'children', type: 'ReactNode', default: 'undefined', description: 'Conteúdo do corpo do card' },
  { prop: 'footer', type: 'ReactNode', default: 'undefined', description: 'Rodapé do card' },
  { prop: 'image', type: 'string | ReactNode', default: 'undefined', description: 'URL de imagem ou elemento React' },
  { prop: 'imageAlt', type: 'string', default: '""', description: 'Texto alternativo da imagem' },
  { prop: 'imagePosition', type: '"top" | "left"', default: '"top"', description: 'Posição da imagem' },
  { prop: 'variant', type: '"default" | "outlined" | "elevated"', default: '"default"', description: 'Estilo visual do card' },
  { prop: 'borderRadius', type: 'string', default: 'undefined', description: 'Border-radius customizado' },
  { prop: 'borderColor', type: 'string', default: 'undefined', description: 'Cor da borda customizada' },
  { prop: 'backgroundColor', type: 'string', default: 'undefined', description: 'Cor de fundo customizada' },
  { prop: 'padding', type: 'string', default: 'undefined', description: 'Padding customizado' },
  { prop: 'shadow', type: 'string', default: 'undefined', description: 'Box-shadow customizado' },
  { prop: 'className', type: 'string', default: '""', description: 'Classe CSS extra' },
  { prop: 'style', type: 'object', default: '{}', description: 'Estilos inline extras' },
]

function CardExamples() {
  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Voltar</Link>
      <h1>Card</h1>

      <section className={styles.section}>
        <h2>Variantes</h2>
        <div className={styles.grid}>
          <Card variant="default" title="Default" subtitle="Variante padrão com borda sutil">
            <p>Conteúdo do card</p>
          </Card>
          <Card variant="outlined" title="Outlined" subtitle="Borda destacada em azul">
            <p>Conteúdo do card</p>
          </Card>
          <Card variant="elevated" title="Elevated" subtitle="Sombra sem borda">
            <p>Conteúdo do card</p>
          </Card>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Com imagem (topo)</h2>
        <div className={styles.grid}>
          <Card
            image="https://placehold.co/400x200"
            imageAlt="Placeholder"
            title="Card com imagem"
            subtitle="Imagem no topo"
          >
            <p>Texto do corpo</p>
          </Card>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Com footer</h2>
        <div className={styles.grid}>
          <Card
            title="Card com rodapé"
            subtitle="Ações no footer"
            footer={
              <div className={styles.footerRow}>
                <Button size="sm" variant="ghost">Cancelar</Button>
                <Button size="sm">Confirmar</Button>
              </div>
            }
          >
            <p>Conteúdo principal</p>
          </Card>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Referência de props</h2>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Prop</th>
              <th>Tipo</th>
              <th>Padrão</th>
              <th>Descrição</th>
            </tr>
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
    </div>
  )
}

export default CardExamples
