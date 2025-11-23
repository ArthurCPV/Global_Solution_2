import { Link } from "react-router-dom";
import { Button } from '@/components/ui/button';

const Sobre = () => {
  return (
    <main className="pt-32 pb-16 min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6 space-y-24">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 leading-tight">
            Sobre a AVGTech
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            A AVGTech é uma plataforma educacional dedicada a profissionais de habilidades manuais essenciais, como eletricistas, carpinteiros e encanadores. Desenvolvida como Global Solution para a disciplina de Software Engineering and Business Model na Faculdade de Informática e Administração Paulista (FIAP), sob orientação do Professor Stephane Cristini Ribeiro Fernandes.
          </p>
        </section>

        {/* Missão e Visão */}
        <section className="grid md:grid-cols-2 gap-12">
          <div className="group p-8 bg-card/95 backdrop-blur-sm border border-border rounded-3xl shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 hover:-translate-y-3">
            <h2 className="text-3xl font-bold mb-6 group-hover:text-primary transition-colors">Nossa Missão</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Preencher a lacuna educacional no mercado de capacitação para trabalhos manuais, oferecendo cursos acessíveis, interativos e imersivos. Capacitar indivíduos e melhorar a qualificação desses trabalhadores, auxiliando empresas a treinarem suas equipes de forma eficaz e econômica, promovendo impacto tanto para os trabalhadores quanto para os setores que dependem deles.
            </p>
          </div>

          <div className="group p-8 bg-card/95 backdrop-blur-sm border border-border rounded-3xl shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 hover:-translate-y-3">
            <h2 className="text-3xl font-bold mb-6 group-hover:text-primary transition-colors">Nossa Visão</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Tornar-se uma solução escalável e acessível para melhorar a qualificação profissional em áreas essenciais para a economia global, focando em um público que muitas vezes é deixado de lado pelas grandes plataformas de ensino.
            </p>
          </div>
        </section>

        {/* Modelo de Negócios */}
        <section className="text-center">
          <h2 className="text-4xl font-bold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-blue-500">Modelo de Negócios</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-4xl mx-auto">
            A startup adota um modelo híbrido, combinando elementos B2C (Business to Consumer) e B2B (Business to Business), baseado em uma plataforma SaaS (Software as a Service) com diferentes fluxos de receita.
          </p>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="p-8 bg-card/95 backdrop-blur-sm border border-border rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4">B2C (Business to Consumer)</h3>
              <p className="text-muted-foreground">
                A plataforma é acessível diretamente aos consumidores finais (profissionais que desejam aprimorar suas habilidades), oferecendo uma série de cursos online pagos e gratuitos, que poderão ser comprados individualmente ou por meio de assinaturas mensais/anuais.
              </p>
            </div>
            <div className="p-8 bg-card/95 backdrop-blur-sm border border-border rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4">B2B (Business to Business)</h3>
              <p className="text-muted-foreground">
                Empresas poderão contratar pacotes de cursos para treinamento de seus colaboradores, com foco no desenvolvimento de competências técnicas específicas para sua área de atuação.
              </p>
            </div>
          </div>
        </section>

        {/* Inovação */}
        <section className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">Tipo de Inovação</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            A inovação principal reside na integração de tecnologias digitais e métodos de ensino interativos, que proporcionarão aos usuários uma experiência imersiva e prática ao aprender habilidades manuais. A plataforma também contará com recursos de mentoria virtual, permitindo que os alunos interajam com instrutores e especialistas para receber orientações personalizadas.
          </p>
        </section>

        {/* CTA Final */}
        <section className="text-center py-16 bg-primary/10 rounded-3xl">
          <h2 className="text-4xl font-bold mb-6">Junte-se a nós!</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">Descubra como a AVGTech pode impulsionar sua jornada profissional.</p>
          <Link to="/cursos">
            <Button
              size="lg"
              className="px-10 py-5 text-xl font-bold bg-primary hover:bg-primary/90 rounded-full shadow-2xl hover:shadow-primary/50 hover:scale-105 transition-all duration-300 flex items-center gap-3"
            >
              Explorar Cursos
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
          </Link>

        </section>
      </div>
    </main>
  );
};

export default Sobre;
