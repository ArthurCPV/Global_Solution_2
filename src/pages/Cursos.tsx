// src/pages/Cursos.tsx
import { useEffect, useState } from "react";
import { coursesApi, matriculaApi } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import CourseCard from "@/components/CourseCard";
import type { Course } from "@/types";

const categorias = ["Todos", "Tecnologia", "Design", "Fotografia", "Marcenaria", "Eletrônica"];

const Cursos = () => {
  const [cursos, setCursos] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [enrolledCourses, setEnrolledCourses] = useState<Set<number>>(new Set());

  const { currentUser, getCurrentUserId } = useAuth();
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [busca, setBusca] = useState("");

  // Load courses and user's enrollments
  useEffect(() => {
    loadCourses();
  }, []);

  useEffect(() => {
    if (currentUser) {
      loadUserEnrollments();
    } else {
      setEnrolledCourses(new Set()); // Clear enrollments when user logs out
    }
  }, [currentUser]);

  const loadCourses = async () => {
    const resp = await coursesApi.listar();
    if (resp.success) setCursos(resp.data);
    setLoading(false);
  };

  const loadUserEnrollments = async () => {
    const userId = getCurrentUserId();
    if (!userId) return;

    try {
      const resp = await matriculaApi.cursosDoUsuario(userId);
      if (resp.success && resp.data) {
        // Extract course IDs that user is enrolled in
        const enrolledIds = new Set(
          Array.isArray(resp.data)
            ? resp.data.map((matricula: any) => matricula.idCurso || matricula.curso?.idCurso)
            : []
        );
        setEnrolledCourses(enrolledIds);
      }
    } catch (error) {
      console.error('Erro ao carregar matrículas do usuário:', error);
    }
  };

  const handleEnrollmentChange = () => {
    // Reload user's enrollments after enrollment/unenrollment
    loadUserEnrollments();
  };

  const cursosFiltrados = cursos
    .filter(c => categoriaSelecionada === "Todos" || c.categoria === categoriaSelecionada)
    .filter(c =>
      c.nomeCurso.toLowerCase().includes(busca.toLowerCase()) ||
      c.descricao.toLowerCase().includes(busca.toLowerCase())
    );

  if (loading) {
    return <div className="text-center pt-[12%] text-xl">Carregando cursos...</div>;
  }

  return (
    <main className="pt-24 pb-16 min-h-screen relative">
      {/* Hero */}
      <section className="bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl font-extrabold">Todos os Cursos</h1>
        </div>
      </section>

      {/* Busca */}
      <div className="container mx-auto px-6 -mt-8 mb-8">
        <Input
          placeholder="Buscar cursos..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="max-w-3xl mx-auto h-12 text-base"
        />
      </div>

      {/* Categorias */}
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categorias.map(cat => (
            <Badge
              key={cat}
              variant={categoriaSelecionada === cat ? "default" : "outline"}
              onClick={() => setCategoriaSelecionada(cat)}
              className="px-6 py-3 cursor-pointer"
            >
              {cat}
            </Badge>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6">
        {cursosFiltrados.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-semibold text-muted-foreground mb-4">
              Nenhum curso encontrado
            </h2>
            <p className="text-muted-foreground">
              Tente ajustar seus filtros de busca ou categoria.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cursosFiltrados.map((curso) => (
              <CourseCard
                key={curso.idCurso}
                course={curso}
                isEnrolled={enrolledCourses.has(curso.idCurso)}
                onEnrollmentChange={handleEnrollmentChange}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Cursos;
