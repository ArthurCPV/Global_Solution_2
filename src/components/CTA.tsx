export const CTA = () => {
  return (
    <section className="py-32 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-700 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-black/20" />
      
      <div className="relative container mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
          Comece sua jornada hoje!
        </h2>
        <p className="text-xl md:text-2xl mb-12 text-white/90 max-w-2xl mx-auto">
          Aprenda algo novo e evolua suas habilidades técnicas com quem realmente entende.
        </p>

        <a
          href="/cursos"
          className="inline-flex items-center gap-3 px-10 py-5 text-xl font-bold text-purple-900 bg-white rounded-full shadow-2xl hover:shadow-purple-400/50 transform hover:scale-110 transition-all duration-300 animate-pulse hover:animate-none"
        >
          Ver Todos os Cursos
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
      </div>
    </section>
  );
};