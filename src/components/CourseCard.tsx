import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { matriculaApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import type { Course } from "@/types";
import React from "react";

interface CourseCardProps {
  course: Course;
  isEnrolled?: boolean;
  onEnrollmentChange?: () => void;
}

const CourseCard = ({ course, isEnrolled = false, onEnrollmentChange }: CourseCardProps) => {
  const { currentUser, getCurrentUserId } = useAuth();
  const [loading, setLoading] = useState(false);
  const [optimisticEnrolled, setOptimisticEnrolled] = useState(isEnrolled);

  // Sincroniza com mudanças externas (ex: reload da página)
  React.useEffect(() => {
    setOptimisticEnrolled(isEnrolled);
  }, [isEnrolled]);

  const handleEnrollmentToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!currentUser || loading) return;

    const userId = getCurrentUserId();
    if (!userId) return;

    const isCanceling = optimisticEnrolled; // Capture antes de otimista

    setLoading(true);

    // Atualização otimista: muda o botão imediatamente
    setOptimisticEnrolled(!optimisticEnrolled);

    try {
      const response = optimisticEnrolled
        ? await matriculaApi.remover(userId, course.idCurso)
        : await matriculaApi.matricular(userId, course.idCurso);

      if (response.success) {
        // Sucesso: confirma a mudança e avisa o pai
        onEnrollmentChange?.();
      } else {
        // Falha: reverte a atualização otimista
        setOptimisticEnrolled(optimisticEnrolled);
        alert(response.error || "Erro ao processar matrícula");
      }
    } catch (error) {
      console.error("Erro na matrícula:", error);
      setOptimisticEnrolled(optimisticEnrolled); // rollback
      alert("Erro de conexão. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="group relative">
      <Link to={`/cursos/${course.idCurso}`} className="block">
        <div className="bg-card/95 backdrop-blur-sm border border-border rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all duration-500 ease-out relative">
          {/* Imagem com overlay */}
          <div className="relative h-56 overflow-hidden">
            <img
              src="img/operation-study.png"
              alt={course.nome}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />

            {/* Overlay gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

            {/* Badge categoria */}
            <div className="absolute top-4 left-4">
              <span className="px-4 py-2 bg-primary/90 backdrop-blur-sm text-primary-foreground text-sm font-semibold rounded-full shadow-lg">
                {"Tecnologia"}
              </span>
            </div>

            {/* Badge nível */}
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full border border-white/30">
                {"Iniciante"}
              </span>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="bg-white/95 backdrop-blur-sm px-6 py-3 rounded-2xl shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span className="text-black font-semibold">Ver Detalhes</span>
              </div>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="p-6 space-y-4">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2 leading-tight">
              {course.nome}
            </h3>

            <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
              {course.descricao}
            </p>

            {/* Metadados */}
            <div className="flex items-center justify-between pt-2 border-t border-border/50">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {("P").charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm text-muted-foreground font-medium">
                    {"Professor Especialista"}
                  </span>
                </div>
              </div>

              <div className="px-3 py-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-sm font-bold rounded-full shadow-lg">
                GRÁTIS
              </div>
            </div>

            {/* Data criação */}
            {course.dataCriacao && (
              <div className="text-xs text-muted-foreground flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Criado em {new Date(course.dataCriacao).toLocaleDateString('pt-BR')}
              </div>
            )}

            {/* Botão de matrícula com loading e otimista */}
            <div className="pt-4">
              {currentUser ? (
                <Button
                  onClick={handleEnrollmentToggle}
                  disabled={loading}
                  variant={optimisticEnrolled ? "destructive" : "default"}
                  className="w-full hover:shadow-lg transition-all duration-300 font-medium"
                  size="lg"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      {optimisticEnrolled ? "Matriculando..." : "Cancelando..."}
                    </span>
                  ) : optimisticEnrolled ? (
                    "Cancelar Inscrição"
                  ) : (
                    "Matricular-se"
                  )}
                </Button>
              ) : (
                <div className="text-center">
                  <div className="px-4 py-2 bg-muted text-muted-foreground text-xs rounded-full inline-block">
                    Faça login para se matricular
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CourseCard;
