export const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-32 pb-40 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Background decorativo sutil */}
      <div className="absolute inset-0 bg-grid-white/5 bg-grid-16" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      <div className="relative container mx-auto px-6 max-w-5xl text-center">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 leading-tight">
            Aprenda habilidades técnicas <br />
            <span className="text-white">de forma simples e prática.</span>
          </h1>
        </div>

        <p className="mt-8 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          Cursos completos de eletrônica, marcenaria, informática, mecânica e muito mais.
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center animate-in zoom-in duration-700 delay-500">
          <a
            href="/cursos"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-black bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all hover:scale-105 hover:shadow-purple-500/50"
          >
            <span className="relative z-10">Explorar Cursos</span>
            <span className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <a
            href="/sobre"
            className="px-8 py-4 text-lg font-medium border-2 border-white/30 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-all"
          >
            Conheça mais
          </a>
        </div>
      </div>

      {/* Ondas decorativas no fundo */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-32 text-background">
          <path fill="currentColor" d="M0,0 L0,120 L1440,80 L1440,0 Z" opacity="0.5" />
        </svg>
      </div>
    </section>
  );
};