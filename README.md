# Gangah Dashboard Admin

Painel administrativo para gerenciamento de produtos, eventos e registros.

## 🚀 Tecnologias Utilizadas

- **Next.js 16.2.6** - Framework React com App Router
- **React 19.2.4** - Biblioteca UI
- **TypeScript** - Tipagem estática
- **Tailwind CSS 4** - Framework CSS
- **Ant Design 6.4.2** - Biblioteca de componentes UI
- **React Hook Form 7.76.0** - Gerenciamento de formulários
- **Zod 4.4.3** - Validação de esquemas
- **TanStack Query 5.100.10** - Gerenciamento de dados e cache
- **TanStack Table 8.21.3** - Tabelas avançadas
- **Axios 1.16.1** - Cliente HTTP
- **Motion 12.38.0** - Animações

## 📋 Funcionalidades

- **Dashboard** - Visão geral do sistema
- **Produtos** - Gerenciamento completo de produtos (criar, editar, visualizar)
- **Eventos** - Gerenciamento de eventos (criar, editar, visualizar)
- **Registros** - Visualização de registros
- **Autenticação** - Sistema de login com JWT (access token + refresh token)
- **Gestão de API** - Cliente HTTP configurado com interceptors para renovação automática de tokens

## 🛠️ Como Iniciar

### Pré-requisitos

- Node.js instalado
- npm ou yarn

### Configuração

1. Clone o repositório:
```bash
git clone <repository-url>
cd gangah-dashboard-admin
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
Crie ou edite o arquivo `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://sua-api.com
```

### Executar em Desenvolvimento

```bash
npm run dev
```

O aplicativo estará disponível em [http://localhost:3001](http://localhost:3001)

### Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento (porta 3001)
- `npm run build` - Cria uma build de produção
- `npm start` - Inicia o servidor de produção
- `npm run lint` - Executa o ESLint

## 📁 Estrutura do Projeto

```
├── app/
│   ├── (admin)/           # Rotas protegidas do painel administrativo
│   │   ├── dashboard/     # Dashboard principal
│   │   ├── products/      # Gerenciamento de produtos
│   │   ├── events/        # Gerenciamento de eventos
│   │   └── registrations/ # Visualização de registros
│   ├── login/             # Página de login
│   └── services/          # Serviços e configurações de API
├── components/            # Componentes reutilizáveis
└── public/               # Arquivos estáticos
```

## 🔐 Autenticação

O sistema utiliza autenticação JWT com:
- Access Token para autenticação de rotas
- Refresh Token para renovação automática de sessão
- Interceptors Axios para renovação transparente de tokens
- Redirecionamento automático para login quando tokens expiram

## 🏗️ Build para Produção

```bash
npm run build
npm start
```

## 📝 Desenvolvimento

Para adicionar novas funcionalidades:
1. Crie componentes na pasta `components/`
2. Adicione rotas em `app/(admin)/`
3. Utilize o serviço de API em `app/services/api.ts`
4. Siga os padrões de código existentes (TypeScript, React Hooks)

## 🌐 Deploy

A maneira mais fácil de fazer deploy é usar a [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

Consulte a [documentação de deploy do Next.js](https://nextjs.org/docs/app/building-your-application/deploying) para mais detalhes.
