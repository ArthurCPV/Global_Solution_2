# 📚 AVGTech — Plataforma Educacional Online

Plataforma educacional gratuita desenvolvida como projeto **Global Solution** pelo curso de **Análise e Desenvolvimento de Sistemas** da FIAP.  
Focada em oferecer **cursos online de tecnologia** de forma acessível, com sistema completo de **matrícula**, **autenticação** e **gerenciamento de usuários**.

---

## 🎯 Objetivo do Projeto

A AVGTech é uma plataforma educacional desenvolvida como Global Solution para democratizar o acesso à educação em tecnologia. O projeto oferece:

- Sistema completo de **autenticação** e cadastro de usuários
- **Matrícula e desmatrícula** em cursos online
- **Gerenciamento administrativo** de cursos e usuários
- Interface **responsiva** e acessível para diversos dispositivos
- **Integração com API backend** Java Spring Boot

O usuário pode se cadastrar, explorar cursos, se matricular e acompanhar seu progresso de aprendizado.

---

## 🧠 Funcionalidades Principais

| Funcionalidade | Descrição |
|----------------|----------|
| ✅ Sistema de autenticação completo | Cadastro, login e gerenciamento de perfil de usuários |
| ✅ Catálogo de cursos online | Navegação, filtros e busca por cursos disponíveis |
| ✅ Matrícula em cursos | Sistema de inscrição/desinscrição em tempo real |
| ✅ Perfil do usuário | Visualização de cursos matriculados e progresso |
| ✅ Gerenciamento administrativo | CRUD completo de cursos e usuários |
| ✅ Interface responsiva | Funciona perfeitamente em desktop, tablet e mobile |
| ✅ API REST integrada | Backend Java Spring Boot com operações CRUD |
| ✅ Sistema de matrículas | Controle de inscrições via API matricula |

---

## 🚀 Como usar a plataforma

### **Para Usuários:**
1. **Acesse** o site e clique em **"Entrar"** no menu superior  
2. **Cadastre-se** com nome, email, CPF e senha  
3. **Explore cursos** na página "Cursos" - filtre por categoria  
4. **Matricule-se** clicando em "Matricular-se" nos cards  
5. **Acesse seu perfil** para ver cursos inscritos na página Integrantes  
6. **Gerencie matrículas** cancelando inscrições quando desejar  

### **Para Administradores:**
1. **Use o botão flutuante** (engrenagem cinza) na página Cursos  
2. **Gerencie cursos** em `/gerenciar-cursos`  
3. **Gerencie usuários** em `/gerenciar-usuarios` (página Integrantes)  

---

## 🗃 Integração com API

### 🔵 Backend Java Spring Boot

| Método | Rota | Ação |
|--------|------|------|
| `GET` | `/usuario` | Lista todos usuários |
| `GET` | `/usuario/{id}` | Busca usuário específico |
| `PUT` | `/usuario` | Atualiza dados do usuário |
| `DELETE` | `/usuario/{id}` | Remove usuário |
| `POST` | `/autenticacao/cadastrar` | Cadastra novo usuário |
| `POST` | `/autenticacao/login` | Faz login do usuário |
| `GET` | `/curso/listar` | Lista todos cursos |
| `GET` | `/curso/id/{id}` | Busca curso específico |
| `POST` | `/matricula/usuario/{userId}/curso/{courseId}` | Matricula usuário |
| `DELETE` | `/matricula/usuario/{userId}/curso/{courseId}` | Cancela matrícula |
| `GET` | `/matricula/usuario/{id}/cursos` | Cursos do usuário |

### 📊 Status da API
- ✅ **API Java Backend**: `https://avgtech-java-gs.onrender.com`
- ✅ **Métodos CRUD**: Usuários, cursos e matrículas  
- ✅ **Integração completa**: Frontend ↔ Backend  
- ✅ **Autenticação**: JWT/Sessão via localStorage  

---

## 📁 Estrutura de Pastas

```
tailwind/
│
├── public/
│   ├── img/
│   │   ├── Arthur.png        
│   │   ├── Gabriel.jpg       
│   │   ├── Vitor.jpg         
│   │   ├── operation-study.png 
│   │   └── [outros recursos]
│
├── src/
│   ├── components/
│   │   ├── Audiences.tsx         
│   │   ├── AuthModal.tsx         
│   │   ├── CourseCard.tsx        
│   │   ├── CTA.tsx               
│   │   ├── Features.tsx          
│   │   ├── FloatingActionButton.tsx 
│   │   ├── Hero.tsx               
│   │   ├── HowItWorks.tsx        
│   │   ├── ui/
│   │   │   ├── accordion.tsx     
│   │   │   ├── badge.tsx         
│   │   │   ├── button.tsx        
│   │   │   ├── card.tsx          
│   │   │   ├── input.tsx          
│   │   │   └── textarea.tsx       
│   │   └── layout/
│   │       ├── Header.tsx        
│   │       └── Footer.tsx        
│   │
│   ├── context/
│   │   ├── AuthContext.tsx       
│   │   └── ThemeContext.tsx      
│   │
│   ├── pages/
│   │   ├── Index.tsx             
│   │   ├── Cursos.tsx            
│   │   ├── CursoDetalhe.tsx      
│   │   ├── Integrantes.tsx       
│   │   ├── Sobre.tsx             
│   │   ├── FAQ.tsx               
│   │   ├── GerenciarCursos.tsx   
│   │   ├── GerenciarUsuarios.tsx 
│   │   ├── UsuarioDetalhe.tsx    
│   │   └── NotFound.tsx          
│   │
│   ├── services/
│   │   ├── api.ts                
│   │   └── mockCourses.ts        
│   │
│   ├── types/
│   │   └── index.ts              
│   │
│   ├── lib/
│   │   └── utils.ts              
│   │
│   ├── App.tsx                   
│   ├── main.tsx                  
│   └── index.css                 
│
├── index.html                    
├── package.json                  
├── tailwind.config.js            
├── tsconfig.json                 
├── vite.config.ts                
└── README.md                     
```

---

## ✔️ Tecnologias Utilizadas

### 🚀 Framework e Linguagens
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

### 🎨 Estilização e UI
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)

### 🛣 Roteamento e Estados
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)

### 🔧 Ferramentas de Desenvolvimento
![Git](https://img.shields.io/badge/Git-F05033?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-121011?style=for-the-badge&logo=github&logoColor=white)
![LocalStorage](https://img.shields.io/badge/LocalStorage-FFA500?style=for-the-badge&logo=google-chrome&logoColor=white)

### 🌐 Backend
![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=java&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-F2F4F9?style=for-the-badge&logo=spring-boot)

---

## 👥 Colaboradores

| Nome | GitHub | LinkedIn | RM |
|------|--------|----------|----|
| Arthur Cabral | [ArthurCPV](https://github.com/ArthurCPV) | [Arthur LinkedIn](https://www.linkedin.com/in/arthur-cabral2101/) | 566515 |
| Vitor Dalmagro | [VitorDalmagro](https://github.com/VitorDalmagro) | [Vitor LinkedIn](https://www.linkedin.com/in/vitor-fria-dalmagro-474524379) | 566052 |
| Gabriel Cedraz | [austrolopithecus](https://github.com/austrolopithecus) | [Gabriel LinkedIn](https://www.linkedin.com/in/gabriel-cedraz-9b971a354) | 565911 |

**Projeto desenvolvido para a Global Solution - FIAP 2025**

---

## 📦 Sumário

1. [Título e Descrição](#-avgtech--plataforma-educacional-online)
2. [Objetivo do Projeto](#-objetivo-do-projeto)
3. [Funcionalidades Principais](#-funcionalidades-principais)
4. [Como usar a plataforma](#-como-usar-a-plataforma)
5. [Integração com API](#-integração-com-api)
6. [Estrutura de Pastas](#-estrutura-de-pastas)
7. [Tecnologias Utilizadas](#-tecnologias-utilizadas)
8. [Colaboradores](#-colaboradores)
9. [Acesso ao Projeto](#-acesso-ao-projeto)

## 📁 Acesso ao Projeto

### 🖥️ **Aplicação Frontend (React/TypeScript/Vite)**
- **Repositório**: [GitHub - AVGTech Frontend](https://github.com/ArthurCPV/Global_Solution_2)
- **Deploy Vercel**: `https://avgtech-gs.vercel.app` *(confirmar após deploy)*

## 🎬 Demonstração

[Clique aqui](https://youtu.be/SEU_VIDEO_AQUI) para ver uma demonstração completa da plataforma AVGTech.
