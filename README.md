# Biblioteca UNIFOR - Frontend Only

Sistema de biblioteca universitária em modo **frontend-only**, sem dependências do Supabase.

## 🎯 O que foi alterado?

Este projeto foi modificado para funcionar **apenas com o frontend**, removendo todas as integrações com Supabase:

### ✅ Removido:
- ❌ `@supabase/supabase-js` - Dependência do Supabase
- ❌ `@tanstack/react-query` - Não é mais necessário sem backend
- ❌ Pasta `/src/integrations/supabase/` - Código de integração
- ❌ Todas as queries e mutations do Supabase

### ✅ Adicionado:
- ✨ Sistema de autenticação mockado (`/src/contexts/AuthContext.tsx`)
- ✨ Dados mockados de livros, reviews e aluguéis (`/src/data/mockBooks.ts`)
- ✨ Estado gerenciado localmente com React hooks

## 🚀 Como rodar o projeto

### Pré-requisitos
- Node.js 18+ e npm instalados

### Instalação

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo desenvolvimento
npm run dev

# 3. Abrir no navegador
# O projeto estará disponível em http://localhost:5173
```

### Build para produção

```bash
npm run build
npm run preview
```

## 🔐 Login no Sistema

O sistema está em **modo demo** e aceita qualquer credencial:

### Usuário Normal
- **Email:** qualquer email (ex: usuario@unifor.br)
- **Senha:** qualquer senha

### Administrador
- **Email:** `admin@unifor.br`
- **Senha:** qualquer senha

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── ui/             # Componentes shadcn/ui
│   ├── Header.tsx      # Cabeçalho do site
│   ├── Footer.tsx      # Rodapé
│   └── BookCard.tsx    # Card de livro
├── contexts/           # Contextos React
│   └── AuthContext.tsx # Gerenciamento de autenticação mockada
├── data/              # Dados mockados
│   └── mockBooks.ts   # Livros, reviews e aluguéis
├── pages/             # Páginas do site
│   ├── Index.tsx      # Página inicial
│   ├── Auth.tsx       # Login/Cadastro
│   ├── Catalog.tsx    # Catálogo de livros
│   ├── BookDetails.tsx # Detalhes do livro
│   ├── MyBooks.tsx    # Meus empréstimos
│   ├── Profile.tsx    # Perfil do usuário
│   └── Admin.tsx      # Painel administrativo
├── hooks/             # React hooks customizados
├── lib/               # Utilitários
└── App.tsx            # Componente principal
```

## 🎨 Funcionalidades

### ✅ Funcionando (Frontend-Only)
- ✅ Navegação entre páginas
- ✅ Catálogo de livros com busca e filtros
- ✅ Detalhes do livro com avaliações
- ✅ Sistema de login mockado
- ✅ Interface responsiva
- ✅ Temas claro/escuro
- ✅ Painel administrativo (visual)

### ⚠️ Simulado (Sem persistência)
- 📚 Aluguel de livros (mostra toast mas não salva)
- 💬 Avaliações (dados estáticos em `mockBooks.ts`)
- 👤 Edição de perfil (mostra toast mas não salva)
- 📊 Estatísticas admin (dados mockados)

## 🔄 Próximos Passos - Integrando Backend

Quando for implementar o backend, você precisará:

### 1. **Criar API REST ou GraphQL**
   - Endpoints para livros (CRUD)
   - Endpoints para aluguéis (criar, listar, devolver)
   - Endpoints para reviews (criar, listar)
   - Autenticação JWT ou similar

### 2. **Substituir dados mockados**
   - Remover `/src/data/mockBooks.ts`
   - Criar serviços API em `/src/services/api.ts`
   - Usar `fetch` ou `axios` para chamadas HTTP

### 3. **Atualizar AuthContext**
   - Conectar com seu sistema de autenticação real
   - Gerenciar tokens JWT
   - Implementar refresh token

### 4. **Adicionar gerenciamento de estado (opcional)**
   - React Query para cache de dados
   - Zustand ou Redux para estado global
   - SWR para fetching de dados

## 📚 Dados Mockados

O projeto inclui **10 livros mockados** nas seguintes categorias:
- Ciência da Computação (4 livros)
- Literatura (3 livros)
- Medicina (1 livro)
- Direito (1 livro)
- Administração (1 livro)
- Psicologia (1 livro)

### Como adicionar mais livros?

Edite o arquivo `/src/data/mockBooks.ts` e adicione mais objetos no array `mockBooks`.

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool
- **React Router** - Roteamento
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **Lucide React** - Ícones

## 🐛 Troubleshooting

### Erro: "Cannot find module '@/...'"
- Certifique-se de que o `tsconfig.json` está configurado corretamente com os paths
- Rode `npm install` novamente

### Página em branco após build
- Verifique se o `vite.config.ts` está correto
- Certifique-se de que todos os imports estão usando caminhos relativos corretos

### Erro ao fazer npm install
- Delete `node_modules` e `package-lock.json`
- Rode `npm install` novamente
- Certifique-se de estar usando Node.js 18+

## 📝 Licença

Este projeto foi criado para fins educacionais na UNIFOR.

## 👨‍💻 Desenvolvedor

Projeto desenvolvido por estudantes da UNIFOR.

---

**💡 Dica:** Este é um projeto frontend-only para desenvolvimento e testes de UI. Para produção, implemente um backend robusto com banco de dados real!
