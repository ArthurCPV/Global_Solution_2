export const Features = () => {
  const features = [
    { title: "Aprenda no seu ritmo", desc: "Aulas práticas e diretas, sem enrolação.", icon: "⏱️" },
    { title: "Certificado", desc: "Comprove suas habilidades ao concluir.", icon: "🎓" },
    { title: "Conteúdo atualizado", desc: "Cursos revisados e otimizados frequentemente.", icon: "🔄" },
  ];

  return (
    <section className="container mx-auto px-6 py-24">
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
        Por que escolher o TechSkills?
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {features.map((item, i) => (
          <div
            key={i}
            className="group relative p-8 bg-card border border-border rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.desc}</p>

            <div className="mt-6 w-16 h-1 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
          </div>
        ))}
      </div>
    </section>
  );
};