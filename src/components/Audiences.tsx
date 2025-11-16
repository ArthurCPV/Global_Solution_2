export const Audiences = () => {
  return (
    <section className="container mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold text-center mb-12">Para quem é o TechSkills?</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {[
          "Iniciantes",
          "Estudantes",
          "Profissionais que querem se atualizar",
        ].map((group, index) => (
          <div
            key={index}
            className="p-6 bg-card border rounded-xl shadow text-center"
          >
            <h3 className="text-xl font-semibold">{group}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};
