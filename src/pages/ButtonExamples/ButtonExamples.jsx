import { Link } from 'react-router-dom'
import Button from '../../components/Button/Button'
import styles from './ButtonExamples.module.css'

const propDocs = [
  { prop: 'variant', type: '"primary" | "secondary" | "ghost" | "danger"', default: '"primary"', description: 'Estilo visual do botão' },
  { prop: 'size', type: '"sm" | "md" | "lg"', default: '"md"', description: 'Tamanho do botão' },
  { prop: 'icon', type: 'ReactNode', default: 'undefined', description: 'Ícone exibido dentro do botão' },
  { prop: 'iconPosition', type: '"left" | "right"', default: '"left"', description: 'Posição do ícone' },
  { prop: 'loading', type: 'bool', default: 'false', description: 'Exibe spinner e desabilita o botão' },
  { prop: 'disabled', type: 'bool', default: 'false', description: 'Desabilita o botão' },
  { prop: 'fullWidth', type: 'bool', default: 'false', description: 'Ocupa toda a largura disponível' },
  { prop: 'rounded', type: 'bool', default: 'false', description: 'Bordas totalmente arredondadas (pill)' },
  { prop: 'borderRadius', type: 'string', default: 'undefined', description: 'Border-radius customizado (ex: "8px")' },
  { prop: 'borderColor', type: 'string', default: 'undefined', description: 'Cor da borda customizada' },
  { prop: 'backgroundColor', type: 'string', default: 'undefined', description: 'Cor de fundo customizada' },
  { prop: 'textColor', type: 'string', default: 'undefined', description: 'Cor do texto customizada' },
  { prop: 'fontFamily', type: 'string', default: 'undefined', description: 'Família tipográfica customizada' },
  { prop: 'fontSize', type: 'string', default: 'undefined', description: 'Tamanho de fonte customizado' },
  { prop: 'fontWeight', type: 'string', default: 'undefined', description: 'Peso de fonte customizado' },
  { prop: 'onClick', type: 'function', default: 'undefined', description: 'Callback chamado ao clicar' },
  { prop: 'children', type: 'ReactNode', default: 'undefined', description: 'Conteúdo/texto do botão' },
  { prop: 'className', type: 'string', default: '""', description: 'Classe CSS extra' },
  { prop: 'style', type: 'object', default: '{}', description: 'Estilos inline extras' },
]

function ButtonExamples() {
  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Voltar</Link>
      <h1>Button</h1>

      <section className={styles.section}>
        <h2>Variantes</h2>
        <div className={styles.row}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Tamanhos</h2>
        <div className={styles.row}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Estados</h2>
        <div className={styles.row}>
          <Button disabled>Disabled</Button>
          <Button loading>Loading</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Modificadores</h2>
        <div className={styles.row}>
          <Button rounded>Rounded</Button>
          <Button fullWidth>Full Width</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Com ícone</h2>
        <div className={styles.row}>
          <Button icon={<span>★</span>}>Ícone esquerda</Button>
          <Button icon={<span>★</span>} iconPosition="right">Ícone direita</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Customização inline</h2>
        <div className={styles.row}>
          <Button backgroundColor="#7c3aed" textColor="#fff" borderRadius="4px">
            Roxo customizado
          </Button>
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

export default ButtonExamples
