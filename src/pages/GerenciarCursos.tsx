import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { coursesApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Course } from "@/types";

const GerenciarCursos = () => {
  const [cursos, setCursos] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [message, setMessage] = useState<string>('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const [formData, setFormData] = useState({
    nome: '',
    descricao: ''
  });

  useEffect(() => {
    loadCursos();
  }, []);

  const loadCursos = async () => {
    setLoading(true);
    const resp = await coursesApi.listar();
    if (resp.success) {
      setCursos(resp.data);
    }
    setLoading(false);
  };

  const showMessage = (message: string, type: 'success' | 'error' = 'success') => {
    setMessage(message);
    setMessageType(type);
    setTimeout(() => setMessage(''), 8000);
  };

  const closeMessage = () => {
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const courseData = {
      nomeCurso: formData.nome,
      nome: formData.nome,
      descricao: formData.descricao,
    };

    try {
      let resp;

      // Dados que a API realmente aceita
      const apiCourseData: any = {
        nome: courseData.nome,
        descricao: courseData.descricao,
        urlVideo: `https://youtube.com/placeholder-${Date.now()}`,
      };

      if (editingCourse) {
        // Update existing course
        resp = await coursesApi.atualizar({
          ...apiCourseData,
          idCurso: editingCourse.idCurso
        });
        if (resp.success) {
          showMessage('✅ Curso atualizado com sucesso!');
          loadCursos();
          setEditingCourse(null);
          setShowForm(false);
        } else {
          showMessage(`❌ Erro ao atualizar curso: ${resp.error || resp.message || "Dados inválidos ou ID não encontrado"}`, 'error');
        }
      } else {
        // Create new course
        resp = await coursesApi.cadastrar(apiCourseData);
        if (resp.success) {
          showMessage('✅ Curso criado com sucesso!');
          loadCursos();
          setShowForm(false);
        } else {
          showMessage(`❌ Erro ao criar curso: ${resp.error || resp.message || "Verifique se nome e descrição estão preenchidos"}`, 'error');
        }
      }

      // Reset form
      setFormData({
        nome: '',
        descricao: ''
      });
    } catch (error: any) {
      console.error('Erro na operação:', error);
      showMessage(`❌ Erro na operação: ${error.message || 'Erro interno do servidor'}`, 'error');
    }
  };

  const handleEdit = (course: Course) => {
    setEditingCourse(course);
    setShowForm(true);
    setFormData({
      nome: course.nomeCurso || '',
      descricao: course.descricao || ''
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Tem certeza que deseja deletar este curso?')) return;

    try {
      const resp = await coursesApi.deletar(id);
      if (resp.success) {
        showMessage('✅ Curso deletado com sucesso!');
        loadCursos();
      } else {
        showMessage(`❌ Erro ao deletar curso: ${resp.message || "Curso não encontrado ou já foi deletado"}`, 'error');
      }
    } catch (error: any) {
      console.error('Erro ao deletar curso:', error);
      showMessage(`❌ Erro ao deletar curso: ${error.message || 'Erro interno do servidor'}`, 'error');
    }
  };

  const startCreate = () => {
    setEditingCourse(null);
    setShowForm(true);
    setFormData({
      nome: '',
      descricao: ''
    });
  };

  const cancelForm = () => {
    setEditingCourse(null);
    setShowForm(false);
    setFormData({
      nome: '',
      descricao: ''
    });
  };

  if (loading) {
    return <div className="text-center pt-[12%] text-xl">Carregando cursos...</div>;
  }

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link
              to="/cursos"
              className="inline-flex items-center gap-2 text-primary underline mb-4 block"
            >
              ← Voltar aos cursos
            </Link>
            <h1 className="text-4xl font-bold">Gerenciar Cursos</h1>
            <p className="text-muted-foreground mt-2">Gerencie todos os cursos da plataforma</p>
          </div>

          <Button
            onClick={startCreate}
            className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
          >
            Novo Curso
          </Button>
        </div>

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg text-sm relative ${
            messageType === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            <button
              onClick={closeMessage}
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
              title="Fechar mensagem"
            >
              ✕
            </button>
            {message}
          </div>
        )}

        {/* Form */}
        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>{editingCourse ? 'Editar Curso' : 'Novo Curso'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Nome do Curso</label>
                  <Input
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    placeholder="Digite o nome do curso"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Descrição</label>
                  <Textarea
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    placeholder="Descrição detalhada do curso"
                    rows={4}
                    required
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    {editingCourse ? 'Atualizar' : 'Criar'} Curso
                  </Button>
                  <Button type="button" variant="outline" onClick={cancelForm}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Courses List */}
        {!cursos.length ? (
          <Card>
            <CardContent className="text-center py-20">
              <h3 className="text-xl font-semibold mb-2">Nenhum curso encontrado</h3>
              <p className="text-muted-foreground">Comece criando seu primeiro curso.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cursos.map((curso) => (
              <Card key={curso.idCurso} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg line-clamp-2">{curso.nomeCurso}</CardTitle>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="secondary">{curso.categoria || 'Tecnologia'}</Badge>
                        <Badge variant="outline">{curso.nivel || 'Iniciante'}</Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                    {curso.descricao}
                  </p>
                  <p className="text-sm mb-2">
                    <strong>Instrutor:</strong> {curso.instrutor || 'Não informado'}
                  </p>
                  {curso.dataCriacao && (
                    <p className="text-xs text-muted-foreground mb-4">
                      Criado em {new Date(curso.dataCriacao).toLocaleDateString('pt-BR')}
                    </p>
                  )}

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(curso)}
                      className="flex-1"
                    >
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(curso.idCurso)}
                      className="flex-1 hover:bg-red-50 hover:text-red-600"
                    >
                      Deletar
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default GerenciarCursos;
