import { Link } from 'react-router-dom'
import styles from './Home.module.css'

const components = [
  { name: 'Button', path: '/components/button', description: 'Botões com variantes, tamanhos, ícones e estados' },
  { name: 'Badge', path: '/components/badge', description: 'Etiquetas para destacar status e categorias' },
  { name: 'Card', path: '/components/card', description: 'Cartões para agrupar conteúdo relacionado' },
  { name: 'FormField', path: '/components/form-field', description: 'Campos de formulário com labels e validação' },
  { name: 'Carousel', path: '/components/carousel', description: 'Carrossel de slides com navegação, dots e auto-play' },
  { name: 'Header', path: '/components/header', description: 'Cabeçalho com logo, navegação, busca e slot de actions' },
]

function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Componentes</h1>
      <p className={styles.subtitle}>Selecione um componente para ver a documentação e exemplos interativos.</p>
      <ul className={styles.list}>
        {components.map((c) => (
          <li key={c.path} className={styles.item}>
            <Link to={c.path} className={styles.link}>
              <span className={styles.name}>{c.name}</span>
              <span className={styles.description}>{c.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default Home
