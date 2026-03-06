# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Comandos

```bash
npm run dev           # servidor de desenvolvimento com HMR
npm run build         # build de produção (saída em dist/)
npm run lint          # verificação com ESLint
npm run preview       # pré-visualizar o build de produção
npm run test          # testes em modo watch (Vitest)
npm run test:coverage # cobertura completa (threshold: 100%)
```

## Arquitetura

SPA com **React 19** + **Vite 8** (beta) + **React Router 7**, sem TypeScript.

**Fluxo da aplicação:**
```
index.html → src/main.jsx (ReactDOM.createRoot + StrictMode) → src/App.jsx (BrowserRouter + Routes)
```

**Rotas:**
```
/                       → Home (índice de componentes)
/components/button      → ButtonExamples
/components/badge       → BadgeExamples
/components/card        → CardExamples
/components/form-field  → FormFieldExamples (slot reservado)
```

**Estrutura de componentes:**
```
src/
├── components/
│   ├── Button/         Button.jsx + Button.module.css + Button.test.jsx
│   ├── Badge/          Badge.jsx + Badge.module.css + Badge.test.jsx
│   ├── Card/           Card.jsx + Card.module.css + Card.test.jsx
│   └── FormField/      (slot reservado para código do usuário)
├── pages/
│   ├── Home/           Home.jsx + Home.module.css + Home.test.jsx
│   ├── ButtonExamples/ ButtonExamples.jsx + .module.css + .test.jsx
│   ├── BadgeExamples/  BadgeExamples.jsx + .module.css + .test.jsx
│   └── CardExamples/   CardExamples.jsx + .module.css + .test.jsx
├── test/
│   └── setup.js        (@testing-library/jest-dom)
└── App.jsx             testes em App.test.jsx
```

**Convenções de estilo:** CSS Modules (`.module.css`) por componente. Estilos globais em `src/index.css`.

**ESLint** usa flat config (ESLint 9.x) — configurado em `eslint.config.js`. Abrange apenas `.js` e `.jsx`; variáveis não utilizadas são permitidas se iniciarem com letra maiúscula ou underscore.

**Testes:** Vitest + @testing-library/react. Cobertura 100% exigida (linhas, funções, branches, statements). Testes co-localizados ao lado dos componentes.
