// src/pages/CursoDetalhe.tsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { coursesApi, matriculaApi } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import AuthModal from "@/components/AuthModal";
import type { Course } from "@/types";

const CursoDetalhe = () => {
  const { id } = useParams<{ id: string }>();
  const [curso, setCurso] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollmentLoading, setEnrollmentLoading] = useState(false);

  const { currentUser, getCurrentUserId } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const resp = await coursesApi.buscarPorId(Number(id));
        if (resp.success) {
          setCurso(resp.data);
        } else {
          setError("Curso não encontrado");
        }
      } catch (err) {
        setError("Erro ao carregar o curso");
      }
      setLoading(false);
    }
    if (id) load();
  }, [id]);

  useEffect(() => {
    if (currentUser && curso) {
      checkEnrollmentStatus();
    } else {
      setIsEnrolled(false);
    }
  }, [currentUser, curso]);

  const checkEnrollmentStatus = async () => {
    if (!currentUser || !curso) return;

    try {
      const userId = getCurrentUserId();
      if (!userId) return;

      const resp = await matriculaApi.cursosDoUsuario(userId);
      if (resp.success && resp.data) {
        // Check if user is enrolled in this specific course
        const enrolledIds = Array.isArray(resp.data)
          ? resp.data.map((matricula: any) => matricula.idCurso || matricula.curso?.idCurso)
          : [];
        setIsEnrolled(enrolledIds.includes(curso.idCurso));
      }
    } catch (error) {
      console.error('Erro ao verificar status de matrícula:', error);
    }
  };

  const handleEnrollment = async () => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }

    if (!curso) return;

    const userId = getCurrentUserId();
    if (!userId) return;

    setEnrollmentLoading(true);

    try {
      const response = await matriculaApi.matricular(userId, curso.idCurso);
      if (response.success) {
        setIsEnrolled(true);
        alert('✅ Matriculado com sucesso!');
      } else {
        alert('❌ Erro ao se matricular no curso');
      }
    } catch (error) {
      console.error('Erro na matrícula:', error);
      alert('Erro na matrícula');
    }

    setEnrollmentLoading(false);
  };

  if (loading) {
    return (
      <main className="container mx-auto px-6 text-center">
        <div className="text-xl pt-[12%]">Carregando curso...</div>
      </main>
    );
  }

  if (error || !curso) {
    return (
      <main className="pt-32 container mx-auto px-6 text-center">
        <h1 className="text-4xl font-bold text-red-500 mb-6">Curso não encontrado</h1>
        <Link
          to="/cursos"
          className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
        >
          Voltar aos cursos
        </Link>
      </main>
    );
  }

  return (
    <div className="min-h-screen mb-10">
      {/* Hero com imagem de fundo */}
      <section className="relative h-96 overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <img
          src={curso.thumbnail}
          alt={curso.nomeCurso}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

        <div className="relative container mx-auto px-6 h-full flex flex-col justify-end pb-12">
          <Link
            to="/cursos"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition mb-6 text-lg"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Voltar aos cursos
          </Link>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight drop-shadow-2xl">
            {curso.nomeCurso}
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-white/90 max-w-4xl drop-shadow-lg">
            {curso.descricao}
          </p>
        </div>
      </section>

      {/* Conteúdo principal */}
      <div className="container mx-auto px-6 mt-4 relative z-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Informações do curso */}
          <div className="lg:col-span-2 space-y-8">
            {/* Card de detalhes */}
            <div className="bg-card/95 backdrop-blur-sm border border-border rounded-3xl p-8 shadow-2xl">
              <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Detalhes do Curso
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Duração */}
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-blue-500/10 rounded-2xl">
                    <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Duração total</p>
                    <p className="text-2xl font-bold">{curso.duracao || "X"} horas</p>
                  </div>
                </div>

                {/* Nível */}
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-green-500/10 rounded-2xl">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Nível</p>
                    <p className="text-2xl font-bold">{curso.nivel || "Iniciante"}</p>
                  </div>
                </div>

                {/* Instrutor */}
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-purple-500/10 rounded-2xl">
                    <svg className="w-8 h-8 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Instrutor</p>
                    <p className="text-2xl font-bold">{curso.instrutor}</p>
                  </div>
                </div>

                {/* Categoria */}
                <div className="flex items-center gap-5">
                  <div className="p-4 bg-pink-500/10 rounded-2xl">
                    <svg className="w-8 h-8 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2m-6 0h6" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-sm">Categoria</p>
                    <p className="text-2xl font-bold">{curso.categoria}</p>
                  </div>
                </div>

                {/* Data de criação */}
                {curso.dataCriacao && (
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-orange-500/10 rounded-2xl">
                      <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Criado em</p>
                      <p className="text-2xl font-bold">{new Date(curso.dataCriacao).toLocaleDateString('pt-BR')}</p>
                    </div>
                  </div>
                )}

                {/* Vídeo */}
                {curso.urlVideo && (
                  <div className="flex items-center gap-5">
                    <div className="p-4 bg-red-500/10 rounded-2xl">
                      <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1a3 3 0 000-6H9m0 0V4a3 3 0 00-3 3v1m0 0h6m-6 0a3 3 0 003 3h1m0 0V4m9 8V9a3 3 0 00-3-3m0 0V4a3 3 0 013 3m0 0h1m-4 0h1m4 0V9a3 3 0 00-3-3m0 0V4" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Vídeo aula</p>
                      <a href={curso.urlVideo} target="_blank" rel="noopener noreferrer" className="text-2xl font-bold text-red-500 hover:text-red-600 transition-colors">
                        Ver vídeo
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sobre o instrutor */}
            <div className="bg-card/95 backdrop-blur-sm border border-border rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Sobre o instrutor</h3>
              <div className="flex items-center gap-6">
                <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
                  {curso.instrutor?.split(" ").map((n: string) => n[0]).join("") || "PE"}
                </div>
                <div>
                  <h4 className="text-2xl font-bold">{curso.instrutor || "Professor Especialista"}</h4>
                  <p className="text-muted-foreground mt-2 leading-relaxed">
                    Especialista em {curso.categoria?.toLowerCase() || "tecnologia"} com mais de 10 anos de experiência prática. Já formou milhares de alunos e atua em projetos reais.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card fixo de inscrição */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-card border border-border/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl">
              <div className="text-center space-y-8">
                <div>
                  <div className="text-5xl font-extrabold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                    GRÁTIS
                  </div>
                </div>

                <Button
                  onClick={isEnrolled ? () => alert('Primeira aula em breve!') : handleEnrollment}
                  className="w-full py-5 bg-gradient-to-r from-primary via-purple-600 to-pink-600 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 group"
                  disabled={enrollmentLoading}
                >
                  {!currentUser && (
                    <>
                      <svg className="w-7 h-7 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                      Faça login para começar
                    </>
                  )}
                  {currentUser && isEnrolled && (
                    <>
                      <svg className="w-7 h-7 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1a3 3 0 000-6H9m0 0V4a3 3 0 00-3 3v1m0 0h6m-6 0a3 3 0 003 3h1m0 0V4" />
                      </svg>
                      Primeira Aula
                    </>
                  )}
                  {currentUser && !isEnrolled && (
                    <>
                      <svg className="w-7 h-7 group-hover:translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                      {enrollmentLoading ? 'Matriculando...' : 'Matricular-se'}
                    </>
                  )}
                </Button>

                <div className="text-sm text-muted-foreground space-y-2 pt-4 border-t border-border/50">
                  <p className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Certificado incluso
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Acesso vitalício
                  </p>
                  <p className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Suporte direto com o instrutor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={(user) => {
          setShowAuthModal(false);
        }}
      />
    </div>
  );
};

export default CursoDetalhe;
