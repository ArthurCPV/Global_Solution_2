// src/pages/FAQ.tsx
import { Accordion, AccordionItem } from "@/components/ui/accordion";

const perguntas = [
  {
    pergunta: "O que é a plataforma AVGTech?",
    resposta: "A AVGTech é uma plataforma educacional gratuita desenvolvida como projeto Global Solution pelo curso de Software Engineering and Business Model da FIAP. Focada em cursos online de tecnologia e ferramentas manuais essenciais.",
  },
  {
    pergunta: "Como fazer cadastro e login?",
    resposta: "Clique no botão 'Entrar' no menu superior direito. Selecione 'Criar Conta' para se cadastrar com nome, email, CPF e senha, ou selecione 'Entrar' para fazer login com suas credenciais.",
  },
  {
    pergunta: "Como me inscrever em um curso?",
    resposta: "Faça login, vá para a página 'Cursos', clique em 'Matricular-se' no card do curso desejado, ou clique em 'Ver Detalhes' para mais informações antes de se inscrever.",
  },
  {
    pergunta: "Onde vejo meus cursos matriculados?",
    resposta: "Na página 'Integrantes', na seção 'Usuários', clique no seu card de usuário para acessar seu perfil e visualizar todos os cursos nos quais está matriculado.",
  },
  {
    pergunta: "Posso cancelar inscrição em um curso?",
    resposta: "Sim! No seu perfil de usuário, ao lado de cada curso matriculado haverá um botão 'Cancelar Inscrição' para desmatricular-se quando desejar.",
  },
  {
    pergunta: "O que é o botão flutuante?",
    resposta: "O botão cinza com ícone de engrenagem no canto inferior direito é um atalho rápido. Na página de cursos, leva ao gerenciamento administrativo. Na página Integrantes, permite acesso rápido ao perfil.",
  },
  {
    pergunta: "Como acessar funções administrativas?",
    resposta: "Para gerenciar cursos, use o botão flutuante na página de cursos. Para gerenciar usuários, vá à página Integrantes e clique em 'Gerenciar Usuários' na seção de usuários.",
  },
  {
    pergunta: "Quais tecnologias foram utilizadas?",
    resposta: "Frontend: React com TypeScript, Tailwind CSS e Vite. Backend: Java Spring Boot com API REST. Banco de dados: Sistema de persistência Java integrado.",
  },
  {
    pergunta: "Como são organizados os cursos?",
    resposta: "Cursos são categorizados por área técnica (Tecnologia, Eletrônica, etc.) e nível de dificuldade. Você pode filtrar por categoria ou pesquisar por nome/descrição.",
  },
  {
    pergunta: "A plataforma funciona em dispositivos móveis?",
    resposta: "Sim! A plataforma é totalmente responsiva e funciona perfeitamente em smartphones, tablets e computadores de todas as telas.",
  }
];

const FAQ = () => {
  return (
    <main className="pt-24 pb-16 min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
          Perguntas Frequentes
        </h1>

        <div className="max-w-4xl mx-auto space-y-6">
          <Accordion type="multiple" className="space-y-4">
            {perguntas.map((item, index) => (
              <AccordionItem key={index} title={item.pergunta}>
                <div className="text-muted-foreground leading-relaxed">
                  {item.resposta}
                </div>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </main>
  );
};

export default FAQ;
