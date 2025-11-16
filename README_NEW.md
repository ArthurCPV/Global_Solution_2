# 📚 TechSkills - Plataforma de Cursos Técnicos Profissionais

## Descrição

**TechSkills** é uma plataforma digital educacional desenvolvida para transformar profissionais através de cursos práticos e imersivos nas áreas de eletricidade, carpintaria, encanamento, mecânica automotiva e outras habilidades técnicas. A aplicação oferece uma experiência de usuário coesa e responsiva em todos os dispositivos, com foco em acessibilidade, usabilidade e aprendizado interativo.

---

## 📊 Status do Projeto

✅ **Em Desenvolvimento** - Fase de integração com APIs backend e refinamento das funcionalidades

- [x] Setup inicial do projeto React + Vite + TypeScript
- [x] Estrutura de rotas com React Router
- [x] Sistema de temas (claro/escuro) com Context API
- [x] Componentes base e layout responsivo
- [x] Página de cursos com filtros
- [ ] Integração completa com API backend
- [ ] Deploy em produção (Vercel)

---

## 📑 Sumário

1. [Sobre o Projeto](#-sobre-o-projeto)
2. [Tecnologias Utilizadas](#-tecnologias-utilizadas)
3. [Instalação](#-instalação)
4. [Como Usar](#-como-usar)
5. [Estrutura de Pastas](#-estrutura-de-pastas)
6. [Endpoints/Rotas Principais](#-endpointsrotas-principais)
7. [Screenshots/Demonstração](#-screenshotsdemonstração)
8. [Autores e Créditos](#-autores-e-créditos)
9. [Contato](#-contato)

---

## 🎯 Sobre o Projeto

### Visão
Criar uma plataforma SPA moderna que conecte profissionais com cursos técnicos de qualidade, proporcionando uma experiência de aprendizado imersiva e acessível.

### Objetivos
- **Educação de Qualidade**: Oferecer cursos práticos ministrados por especialistas
- **Acessibilidade**: Interface responsiva e acessível para todos os usuários
- **Escalabilidade**: Arquitetura modular e eficiente com componentes reutilizáveis
- **Experiência do Usuário**: Interface intuitiva com temas personalizáveis

### Funcionalidades Principais
- 🏠 Página inicial com seções de destaque
- 🎓 Catálogo de cursos com filtros e busca
- 📖 Páginas de detalhes dos cursos
- 👥 Página de integrantes com links sociais (GitHub, LinkedIn)
- ❓ FAQ com perguntas frequentes
- 🌓 Sistema de tema claro/escuro
- 📱 Design totalmente responsivo (xs, sm, md, lg, xl)
- ♿ Acessibilidade otimizada

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19.2.0** - Biblioteca UI
- **Vite 7.2.2** - Build tool e dev server
- **TypeScript 5.9.3** - Linguagem tipada
- **React Router DOM 6.20.0** - Roteamento SPA
- **Tailwind CSS 3.3.2** - Estilização utilitária
- **React Hook Form 7.48.0** - Gerenciamento de formulários
- **CLSX 2.0.0** - Utilitário para classes condicionais
- **Tailwind Merge 2.2.0** - Merge seguro de classes Tailwind

### Desenvolvimento
- **ESLint 9.39.1** - Linting de código
- **Autoprefixer 10.4.22** - Prefixos CSS automáticos
- **PostCSS 8.5.6** - Processamento de CSS

---

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ e npm/yarn instalados
- Git para versionamento

### Passos

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/techskills.git
   cd techskills/tailwind
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Configure variáveis de ambiente** (criar arquivo `.env.local`):
   ```env
   VITE_API_URL=http://localhost:8080/api
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

   A aplicação estará disponível em `http://localhost:5173`

---

## 🚀 Como Usar

### Desenvolvimento Local

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Verificar linting
npm run lint
```

### URL da Aplicação em Produção
🔗 **[https://techskills-deploy.vercel.app](https://techskills-deploy.vercel.app)**

### Navegação Principal
- **Página Inicial** (`/`) - Visão geral da plataforma
- **Cursos** (`/cursos`) - Catálogo completo de cursos
- **Detalhe do Curso** (`/cursos/:id`) - Informações detalhadas de um curso
- **Integrantes** (`/integrantes`) - Equipe responsável pelo projeto
- **Sobre** (`/sobre`) - Informações sobre a plataforma
- **FAQ** (`/faq`) - Perguntas frequentes

---

## 📁 Estrutura de Pastas

```
tailwind/
├── src/
│   ├── assets/                 # Imagens e arquivos estáticos
│   ├── components/
│   │   ├── common/            # Componentes reutilizáveis
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Input.tsx
│   │   ├── home/              # Componentes da página inicial
│   │   │   ├── Hero.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── Audiences.tsx
│   │   │   └── CTA.tsx
│   │   ├── layout/            # Componentes de layout
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── ui/                # Componentes UI base
│   │   └── NavLink.tsx
│   ├── context/
│   │   └── ThemeContext.tsx   # Context para tema global
│   ├── hooks/
│   │   ├── use-toast.ts
│   │   └── use-mobile.tsx
│   ├── lib/
│   │   └── utils.ts           # Utilitários gerais
│   ├── pages/
│   │   ├── Index.tsx          # Página inicial
│   │   ├── Cursos.tsx         # Listagem de cursos
│   │   ├── CursoDetalhe.tsx   # Detalhe do curso
│   │   ├── Integrantes.tsx    # Página de integrantes
│   │   ├── Sobre.tsx          # Página sobre
│   │   ├── FAQ.tsx            # FAQ
│   │   └── NotFound.tsx       # Página 404
│   ├── services/
│   │   └── api.ts             # Serviço de API
│   ├── types/
│   │   └── index.ts           # Tipos e interfaces TypeScript
│   ├── App.tsx                # Componente raiz
│   ├── App.css                # Estilos da app
│   ├── index.css              # Estilos globais com Tailwind
│   ├── main.tsx               # Entrada da aplicação
│   └── vite-env.d.ts
├── public/                    # Arquivos públicos
├── package.json
├── tsconfig.json              # Configuração TypeScript
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts             # Configuração Vite
├── tailwind.config.js         # Configuração Tailwind
├── postcss.config.js          # Configuração PostCSS
├── eslint.config.js           # Configuração ESLint
└── README.md
```

---

## 🔗 Endpoints/Rotas Principais

### Rotas do Frontend (React Router)

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/` | Index | Página inicial com hero e destaques |
| `/cursos` | Cursos | Listagem de todos os cursos com filtros |
| `/cursos/:id` | CursoDetalhe | Página detalhada de um curso específico |
| `/integrantes` | Integrantes | Equipe do projeto |
| `/sobre` | Sobre | Informações sobre a plataforma |
| `/faq` | FAQ | Perguntas frequentes |
| `/*` | NotFound | Página 404 para rotas inválidas |

### Endpoints da API Backend (Java)

#### Cursos
```
GET    /api/courses           # Listar todos os cursos
GET    /api/courses/:id       # Buscar curso por ID
POST   /api/courses           # Criar novo curso
PUT    /api/courses/:id       # Atualizar curso
DELETE /api/courses/:id       # Deletar curso
```

#### Usuários
```
GET    /api/users             # Listar usuários
GET    /api/users/:id         # Buscar usuário por ID
POST   /api/users             # Criar usuário
PUT    /api/users/:id         # Atualizar usuário
DELETE /api/users/:id         # Deletar usuário
```

---

## 🎨 Screenshots/Demonstração

### 📸 Capturas de Tela

**Página Inicial (Hero Section)**
![Hero Section](https://via.placeholder.com/1200x600/1e40af/ffffff?text=Hero+Section)

**Catálogo de Cursos**
![Catálogo de Cursos](https://via.placeholder.com/1200x600/1e40af/ffffff?text=Catálogo+de+Cursos)

**Página de Integrantes**
![Integrantes](https://via.placeholder.com/1200x600/1e40af/ffffff?text=Página+de+Integrantes)

**Tema Escuro**
![Tema Escuro](https://via.placeholder.com/1200x600/1a1a2e/ffffff?text=Tema+Escuro)

### 🎥 Vídeo de Demonstração
📹 **[Assistir Demonstração no YouTube](https://youtube.com)**

---

## 👥 Autores e Créditos

### Equipe de Desenvolvimento

| Nome | RM | Turma | GitHub | LinkedIn |
|------|-------|-------|--------|----------|
| Seu Nome Completo | RM12345 | 1TDSPX | [GitHub](https://github.com) | [LinkedIn](https://linkedin.com) |
| Nome Integrante 2 | RM12346 | 1TDSPX | [GitHub](https://github.com) | [LinkedIn](https://linkedin.com) |
| Nome Integrante 3 | RM12347 | 1TDSPX | [GitHub](https://github.com) | [LinkedIn](https://linkedin.com) |

### Tecnologias & Inspiração
- React Official Documentation
- Tailwind CSS Documentation
- Vite Documentation
- TypeScript Official Docs

---

## 📧 Contato

### Informações da Equipe

#### 👨‍💻 Integrante 1
- **Nome:** Seu Nome Completo
- **RM:** RM12345
- **Turma:** 1TDSPX
- **Avatar:** ![Avatar](https://via.placeholder.com/100x100/1e40af/ffffff?text=Foto)
- **Email:** seu.email@email.com
- **GitHub:** [@seu-usuario](https://github.com)
- **LinkedIn:** [seu-perfil](https://linkedin.com/in/seu-usuario)

#### 👨‍💻 Integrante 2
- **Nome:** Nome Integrante 2
- **RM:** RM12346
- **Turma:** 1TDSPX
- **Avatar:** ![Avatar](https://via.placeholder.com/100x100/1e40af/ffffff?text=Foto)
- **Email:** integrante2@email.com
- **GitHub:** [@integrante2](https://github.com)
- **LinkedIn:** [integrante2](https://linkedin.com/in/integrante2)

#### 👨‍💻 Integrante 3
- **Nome:** Nome Integrante 3
- **RM:** RM12347
- **Turma:** 1TDSPX
- **Avatar:** ![Avatar](https://via.placeholder.com/100x100/1e40af/ffffff?text=Foto)
- **Email:** integrante3@email.com
- **GitHub:** [@integrante3](https://github.com)
- **LinkedIn:** [integrante3](https://linkedin.com/in/integrante3)

### Links Importantes
- 🔗 **GitHub Repository:** [https://github.com/seu-usuario/techskills](https://github.com/seu-usuario/techskills)
- 🌐 **Aplicação em Produção:** [https://techskills-deploy.vercel.app](https://techskills-deploy.vercel.app)
- 📺 **Vídeo de Apresentação:** [https://youtube.com/watch?v=seu-video](https://youtube.com/watch?v=seu-video)
- 📱 **Suporte:** Entre em contato via GitHub ou email

---

## 📋 Licença

Este projeto é desenvolvido como parte de uma Global Solution e segue os padrões acadêmicos estabelecidos.

---

## 🤝 Contribuições

Contribuições são bem-vindas! Para contribuir:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## ✨ Agradecimentos

- Obrigado aos professores pelas orientações e suporte
- Comunidade React e Tailwind CSS
- Todos os que contribuíram para este projeto

---

**Desenvolvido com ❤️ para a Global Solution**
