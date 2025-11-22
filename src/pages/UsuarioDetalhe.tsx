import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { usersApi, matriculaApi, coursesApi } from "@/services/api";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Course } from "@/types";

const UsuarioDetalhe = () => {
  const { id } = useParams<{ id: string }>();
  const [usuario, setUsuario] = useState<any>(null);
  const [cursosInscritos, setCursosInscritos] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  useEffect(() => {
    if (id) {
      loadUsuario();
      loadCursosInscritos();
    }

    // Simulação: verificar se o usuário atual está logado
    const loggedUserId = localStorage.getItem('currentUserId');
    if (loggedUserId) {
      setCurrentUserId(parseInt(loggedUserId));
    }
  }, [id]);

  const loadUsuario = async () => {
    try {
      const response = await usersApi.buscarPorId(Number(id));
      if (response.success && response.data) {
        setUsuario(response.data);
      } else {
        setError("Usuário não encontrado");
      }
    } catch (err: any) {
      console.error('Erro ao carregar usuário:', err);
      setError("Erro ao carregar usuário: " + (err.message || "Erro desconhecido"));
    }
  };

  const loadCursosInscritos = async () => {
    try {
      const response = await matriculaApi.cursosDoUsuario(Number(id));
      if (response.success && response.data) {
        const matriculas = Array.isArray(response.data) ? response.data : [];
        if (matriculas.length > 0) {
          const cursosPromises = matriculas.map(async (matricula: any) => {
            try {
              // Assume que o API retorna objetos com idCurso
              const cursoId = matricula.idCurso || matricula.curso?.id;
              if (cursoId) {
                const cursoDetail = await coursesApi.buscarPorId(cursoId);
                return cursoDetail.success ? cursoDetail.data : null;
              }
              return null;
            } catch (error) {
              console.error('Erro ao carregar curso:', error);
              return null;
            }
          });

          const cursos = (await Promise.all(cursosPromises)).filter(Boolean) as Course[];
          setCursosInscritos(cursos);
        } else {
          setCursosInscritos([]);
        }
      }
    } catch (err: any) {
      console.error("Erro ao carregar cursos do usuário:", err);
      setError("Erro ao carregar cursos: " + (err.message || "Erro desconhecido"));
    }
    setLoading(false);
  };

  const handleDesmatricular = async (cursoId: number) => {
    if (!currentUserId) {
      alert("Você precisa estar logado para se desmatricular!");
      return;
    }

    if (!confirm("Tem certeza que deseja se desmatricular deste curso?")) return;

    try {
      const response = await matriculaApi.remover(currentUserId, cursoId);
      if (response.success) {
        setCursosInscritos(prev => prev.filter(c => c.idCurso !== cursoId));
        alert("✅ Desmatriculado com sucesso!");
      } else {
        alert("❌ Erro ao se desmatricular do curso");
      }
    } catch (error: any) {
      alert("❌ Erro na operação: " + (error.message || "Erro desconhecido"));
    }
  };

  if (loading) {
    return <div className="text-center pt-[12%]">Carregando informações do usuário...</div>;
  }

  if (error || !usuario) {
    return (
      <div className="min-h-screen pt-32 pb-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl font-bold text-red-500 mb-6">{error || "Usuário não encontrado"}</h1>
          <p className="text-muted-foreground mb-6">ID: {id}</p>
          <Link to="/integrantes" className="text-primary underline">
            ← Voltar para Integrantes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-6">
        {/* Header com botão voltar */}
        <div className="mb-8">
          <Link
            to="/integrantes"
            className="inline-flex items-center gap-2 text-primary underline mb-4 block"
          >
            ← Voltar para Integrantes
          </Link>
        </div>

        {/* Perfil do Usuário */}
        <Card className="mb-12">
          <CardHeader className="text-center pb-8">
            {/* Avatar */}
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-2xl mb-6">
              {(usuario.nome || usuario.name || 'U').charAt(0).toUpperCase()}
            </div>

            <h2 className="text-3xl font-bold mb-4">{usuario.nome || usuario.name || "Usuário"}</h2>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">ID:</span>
                  <Badge variant="secondary">{usuario.idUsuario}</Badge>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Nome:</span>
                  <span className="font-medium">{usuario.nome || usuario.name || 'Não informado'}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium">{usuario.email || 'Não informado'}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">CPF:</span>
                  <Badge variant="outline">{usuario.cpf || 'Não informado'}</Badge>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Telefone:</span>
                  <span className="font-medium">{usuario.numeroTelefone || usuario.numero_telefone || 'Não informado'}</span>
                </div>

                {usuario.dataCriacao && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Cadastro:</span>
                    <span className="font-medium">
                      {new Date(usuario.dataCriacao).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Cursos Inscritos */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Cursos Inscritos</h2>
            <Badge variant="secondary" className="text-lg px-3 py-1">
              {cursosInscritos.length} {cursosInscritos.length === 1 ? 'curso' : 'cursos'}
            </Badge>
          </div>

          {cursosInscritos.length === 0 ? (
            <Card>
              <CardContent className="text-center py-20">
                <h3 className="text-xl font-semibold mb-4">Nenhum curso inscrito</h3>
                <p className="text-muted-foreground mb-6">
                  {currentUserId === Number(id)
                    ? "Você ainda não se inscreveu em nenhum curso."
                    : "Este usuário ainda não se inscreveu em nenhum curso."
                  }
                </p>
                {currentUserId === Number(id) && (
                  <Link to="/cursos">
                    <Button>Explorar Cursos Disponíveis</Button>
                  </Link>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {cursosInscritos.map((curso) => (
                <Card key={curso.idCurso} className="group hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{curso.nomeCurso}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {curso.descricao}
                    </p>

                    <div className="flex justify-between items-center mb-4">
                      <Badge variant={curso.nivel === 'Iniciante' ? 'secondary' : curso.nivel === 'Intermediário' ? 'default' : 'destructive'}>
                        {curso.nivel}
                      </Badge>
                      {curso.categoria && (
                        <span className="text-xs text-muted-foreground">{curso.categoria}</span>
                      )}
                    </div>

                    {currentUserId === Number(id) && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDesmatricular(curso.idCurso)}
                        className="w-full hover:bg-red-50 hover:text-red-600 hover:border-red-300"
                      >
                        Cancelar Inscrição
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UsuarioDetalhe;
