export const HowItWorks = () => {
  const steps = [
    { title: "1. Escolha o curso", desc: "Navegue por diversas categorias." },
    { title: "2. Estude online", desc: "Acesse quando quiser, no seu ritmo." },
    { title: "3. Pratique", desc: "Coloque o conhecimento em ação." },
    { title: "4. Conclua e receba certificado", desc: "Mostre sua evolução." },
  ];

  return (
    <section className="container mx-auto px-6 py-24 bg-muted/50">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Como funciona?</h2>

      <div className="grid md:grid-cols-4 gap-8 relative">
        {/* Linha conectando os cards */}
        <div className="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30" />

        {steps.map((step, i) => (
          <div
            key={i}
            className="relative text-center group"
          >
            <div className="relative z-10 p-6 bg-background rounded-2xl shadow-xl border hover:border-purple-500 transition-all hover:scale-105">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};