// src/pages/FAQ.tsx
import { Accordion, AccordionItem } from "@/components/ui/accordion";

const perguntas = [
  {
    pergunta: "Como funcionam os cursos?",
    resposta: "Os cursos são 100% online e você pode assistir no seu ritmo.",
  },
  {
    pergunta: "Recebo certificado?",
    resposta: "Sim! Você recebe um certificado digital ao concluir o curso.",
  },
  {
    pergunta: "Os cursos são gratuitos?",
    resposta: "Alguns sim! Outros são premium, mas com preços acessíveis.",
  },
  // Adicione mais se quiser, para testar o layout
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