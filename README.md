# 🧑‍💻 Workshop: React para Iniciantes

Um projeto React completo com Vite e React Router DOM que ensina os fundamentos do React de forma prática e descomplicada.

## 📋 Sobre o Projeto

Este workshop foi desenvolvido para apresentar os conceitos fundamentais do React através de exemplos práticos e demonstrações interativas. O projeto está organizado em seções que cobrem desde componentização básica até conceitos avançados como Virtual DOM, Reconciliation e Hooks.

## 🎯 Objetivos

- ✅ Apresentar os fundamentos essenciais do React: componentização, props, estado e eventos
- ✅ Explicar de forma simples como o Virtual DOM otimiza a atualização da interface
- ✅ Mostrar como o React decide o que atualizar através do Reconciliation
- ✅ Introduzir o React Fiber e suas melhorias de performance
- ✅ Demonstrar erros e boas práticas com Hooks

## 🚀 Tecnologias Utilizadas

- **React 19.1.0** - Biblioteca principal
- **Vite 6.3.5** - Build tool e servidor de desenvolvimento
- **React Router DOM 7.6.1** - Roteamento
- **Tailwind CSS 4.1.7** - Estilização
- **shadcn/ui** - Componentes de interface
- **Lucide React** - Ícones
- **Framer Motion** - Animações

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── ui/              # Componentes shadcn/ui
│   └── Layout.jsx       # Layout principal com navegação
├── pages/
│   ├── Home.jsx         # Página inicial
│   ├── Componentizacao.jsx
│   ├── EstadoEventos.jsx
│   ├── VirtualDOM.jsx
│   ├── Reconciliation.jsx
│   └── Hooks.jsx        # (Em manutenção)
├── App.jsx              # Configuração de rotas
└── main.jsx             # Ponto de entrada
```

## 🎓 Conteúdo do Workshop

### 1. 🧩 Componentização
- O que são componentes
- Props e reutilização
- Estado local
- Boas práticas

### 2. ⚡ Estado & Eventos
- useState Hook
- Manipulação de eventos
- Formulários controlados
- useEffect para efeitos colaterais

### 3. 👁️ Virtual DOM
- Conceito e funcionamento
- Comparação DOM manual vs React
- Algoritmo de Diff
- Otimizações de performance

### 4. 🔄 Reconciliation
- Como o React decide o que atualizar
- Importância das keys
- Demonstrações práticas
- Algoritmo interno

### 5. 🧵 React Fiber
- Nova arquitetura de reconciliação
- Renderização interruptível e assíncrona
- Sistema de prioridades
- Comparação React 15 vs 16+
- Demonstrações interativas

### 6. 🔧 Hooks *(Em desenvolvimento)*
- Página temporária com informações sobre desenvolvimento futuro
- Conteúdo completo em breve

## 🛠️ Como Executar

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou pnpm

### Instalação e Execução

1. **Clone o projeto** (se aplicável)
```bash
git clone <url-do-repositorio>
cd react-workshop-iniciantes
```

2. **Instale as dependências**
```bash
npm install
# ou
pnpm install
```

3. **Execute o servidor de desenvolvimento**
```bash
npm run dev
# ou
pnpm run dev
```

4. **Acesse no navegador**
```
http://localhost:5173
```

## 📚 Metodologia

- **Aulas expositivas curtas** com analogias visuais
- **Demonstrações práticas** organizadas por rotas
- **Exemplos progressivos** do DOM manual até Virtual DOM
- **Material completo** para consulta e prática

## 🎯 Público-alvo

- Iniciantes em React que querem aprender de forma clara
- Desenvolvedores que querem entender como o React funciona
- Quem quer ir além do "copiar e colar código"

## 🛠️ Pré-requisitos para Aprendizado

- Conhecimentos básicos de JavaScript
- Fundamentos de HTML/CSS
- Vontade de aprender! 🚀

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza build de produção
- `npm run lint` - Executa linting do código

## 🎨 Características do Design

- **Layout responsivo** com Tailwind CSS
- **Navegação lateral** com indicadores visuais
- **Componentes interativos** para demonstrações
- **Código syntax highlighting** para exemplos
- **Analogias visuais** para facilitar o aprendizado

## 🔧 Funcionalidades Implementadas

- ✅ Navegação entre seções com React Router
- ✅ Layout responsivo e acessível
- ✅ Exemplos interativos de componentes
- ✅ Demonstrações de estado e eventos
- ✅ Simulação do Virtual DOM
- ✅ Visualização do algoritmo de Reconciliation
- ✅ Seção completa sobre React Fiber com demonstrações interativas
- 🚧 Seção de Hooks (temporariamente em desenvolvimento)

## 📄 Licença

Este projeto foi desenvolvido para fins educacionais.

## 🤝 Contribuições

Este é um projeto educacional. Sugestões e melhorias são sempre bem-vindas!

---

**Desenvolvido com ❤️ para ensinar React de forma clara e prática**
