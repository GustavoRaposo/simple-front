import { Link } from 'react-router-dom'
import Badge from '../../components/Badge/Badge'
import styles from './BadgeExamples.module.css'

const propDocs = [
  { prop: 'label', type: 'string', default: 'undefined', description: 'Texto exibido no badge' },
  { prop: 'variant', type: '"default" | "success" | "warning" | "danger" | "info"', default: '"default"', description: 'Estilo visual predefinido' },
  { prop: 'color', type: 'string', default: 'undefined', description: 'Cor do texto customizada' },
  { prop: 'backgroundColor', type: 'string', default: 'undefined', description: 'Cor de fundo customizada' },
  { prop: 'borderRadius', type: 'string', default: 'undefined', description: 'Border-radius customizado' },
  { prop: 'fontSize', type: 'string', default: 'undefined', description: 'Tamanho de fonte customizado' },
  { prop: 'fontWeight', type: 'string', default: 'undefined', description: 'Peso de fonte customizado' },
  { prop: 'icon', type: 'ReactNode', default: 'undefined', description: 'Ícone exibido junto ao label' },
  { prop: 'iconPosition', type: '"left" | "right"', default: '"left"', description: 'Posição do ícone' },
  { prop: 'className', type: 'string', default: '""', description: 'Classe CSS extra' },
  { prop: 'style', type: 'object', default: '{}', description: 'Estilos inline extras' },
]

function BadgeExamples() {
  return (
    <div className={styles.page}>
      <Link to="/" className={styles.back}>← Voltar</Link>
      <h1>Badge</h1>

      <section className={styles.section}>
        <h2>Variantes</h2>
        <div className={styles.row}>
          <Badge label="Default" variant="default" />
          <Badge label="Success" variant="success" />
          <Badge label="Warning" variant="warning" />
          <Badge label="Danger" variant="danger" />
          <Badge label="Info" variant="info" />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Com ícone</h2>
        <div className={styles.row}>
          <Badge label="Ativo" variant="success" icon={<span>✓</span>} />
          <Badge label="Pendente" variant="warning" icon={<span>⏳</span>} iconPosition="right" />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Customização inline</h2>
        <div className={styles.row}>
          <Badge label="Custom" backgroundColor="#7c3aed" color="#fff" borderRadius="4px" />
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

export default BadgeExamples
