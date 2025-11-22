// src/pages/FAQ.tsx
import { Accordion, AccordionItem } from "@/components/ui/accordion";

const perguntas = [
  {
    pergunta: "O que é a plataforma AVGTech Learning?",
    resposta: "AVGTech Learning é uma plataforma educacional moderna desenvolvida pela Global Solution, focada em oferecer cursos de tecnologia de qualidade. A plataforma permite que usuários se cadastrem, façam login e se inscrevam em diversos cursos online.",
  },
  {
    pergunta: "Como funcionam os cursos?",
    resposta: "Os cursos são 100% online e você pode assistir no seu ritmo. Cada curso contém material didático, vídeos explicativos e exercícios práticos. Você pode acompanhar seu progresso e receber certificado ao final.",
  },
  {
    pergunta: "Recebo certificado?",
    resposta: "Sim! Você recebe um certificado digital ao concluir o curso com sucesso. O certificado fica disponível em seu perfil e pode ser baixado.",
  },
  {
    pergunta: "Os cursos são gratuitos?",
    resposta: "Atualmente, todos os cursos são gratuitos. A plataforma foca em democratizar o acesso à educação em tecnologia.",
  },
  {
    pergunta: "Como posso me cadastrar na plataforma?",
    resposta: "Para se cadastrar, clique no ícone de perfil no menu, selecione 'Cadastrar' e preencha seus dados (nome, email, CPF, telefone e senha). Após o cadastro, você será logado automaticamente.",
  },
  {
    pergunta: "Como fazer login?",
    resposta: "Clique no ícone de perfil, selecione 'Login' e informe seu email e senha. Seus dados ficarão salvos para facilitar futuros acessos.",
  },
  {
    pergunta: "Como se inscrever em um curso?",
    resposta: "Para se inscrever, primeiro faça login, navegue até a página de cursos, clique no curso desejado e depois em 'Ver Detalhes'. Na página do curso, você encontrará um botão para inscrição.",
  },
  {
    pergunta: "Onde posso ver meus cursos inscritos?",
    resposta: "Na seção 'Usuários' da página Integrantes, clique no seu card de usuário. Você será direcionado para sua página de perfil, onde poderá ver todos os cursos nos quais está inscrito.",
  },
  {
    pergunta: "Posso me desmatricular de um curso?",
    resposta: "Sim! Em sua página de perfil de usuário, ao lado de cada curso inscrito, há um botão vermelho (X) que permite desmatricular-se do curso.",
  },
  {
    pergunta: "Como pesquisar usuários?",
    resposta: "Na página Integrantes, na seção 'Usuários', há uma barra de pesquisa onde você pode buscar usuários por ID, CPF ou nome. Digite qualquer parte dessas informações e os resultados aparecerão automaticamente.",
  },
  {
    pergunta: "O que é o botão flutuante?",
    resposta: "O botão laranja/redondo que aparece no canto inferior direito é um atalho rápido. Na página de cursos, leva ao gerenciamento de cursos. Na página Integrantes, permite acessar o perfil do usuário atual ou fazer login.",
  },
  {
    pergunta: "Para que serve a página 'Gerenciar Cursos'?",
    resposta: "Esta página é para administradores e permite criar, editar e excluir cursos da plataforma. Você pode alterar nome, descrição, categoria, nível, instrutor e outros detalhes dos cursos.",
  },
  {
    pergunta: "Como acessar o gerenciamento de usuários?",
    resposta: "Na página Integrantes, na seção 'Usuários', há um botão 'Gerenciar Usuários' que leva à página administrativa onde é possível criar, editar e excluir contas de usuário.",
  },
  {
    pergunta: "Quais tecnologias foram utilizadas no projeto?",
    resposta: "O projeto foi desenvolvido utilizando: Frontend - React com TypeScript, Tailwind CSS para estilização, Vite como bundler. Backend - Java Spring Boot com API REST. Banco de dados - Integração com sistema de persistência Java.",
  },
  {
    pergunta: "Como são organizados os cursos?",
    resposta: "Os cursos são organizados por categoria (Tecnologia, Design, etc.) e nível (Iniciante, Intermediário, Avançado). Você pode filtrar os cursos por categoria ou fazer pesquisa por nome/descrição.",
  },
  {
    pergunta: "Posso acessar a plataforma em dispositivos móveis?",
    resposta: "Sim! A plataforma é totalmente responsiva e funciona perfeitamente em smartphones, tablets e computadores de diversas telas.",
  },
  {
    pergunta: "Como entro em contato com o suporte?",
    resposta: "Para dúvidas técnicas ou problemas na plataforma, entre em contato com os desenvolvedores através dos links do LinkedIn ou GitHub na página Integrantes.",
  },
  {
    pergunta: "Os cursos têm prazo de validade?",
    resposta: "Não! Uma vez inscrito em um curso, você terá acesso vitalício ao conteúdo, mesmo após concluí-lo.",
  },
  {
    pergunta: "Posso fazer vários cursos ao mesmo tempo?",
    resposta: "Sim! Você pode se inscrever em quantos cursos desejar e acompanhar seu progresso em cada um individualmente.",
  },
  {
    pergunta: "O que significa a badge 'Vídeo disponível'?",
    resposta: "Esta badge indica que o curso possui material em vídeo adicional. Você pode acessar estes vídeos clicando no link na página de detalhes do curso.",
  },
  {
    pergunta: "Como vejo o número de cursos que um usuário está inscrito?",
    resposta: "Na seção de usuários da página Integrantes, cada card de usuário mostra uma badge indicando quantos cursos aquela pessoa está matriculada.",
  },
  {
    pergunta: "Posso editar minhas informações de perfil?",
    resposta: "Atualmente, o sistema permite visualizar as informações do perfil, mas as edições são realizadas pelos administradores através da página 'Gerenciar Usuários'.",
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
