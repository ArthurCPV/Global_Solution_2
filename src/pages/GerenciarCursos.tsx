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
  const [deletingIds, setDeletingIds] = useState<Set<number>>(new Set());
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [message, setMessage] = useState<string>('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  const [formData, setFormData] = useState({
    nome: "",
    descricao: ""
  });

  useEffect(() => {
    loadCursos();
  }, []);

  const loadCursos = async () => {
    setLoading(true);
    const resp = await coursesApi.listar();
    if (resp.success) setCursos(resp.data);
    setLoading(false);
  };

  const showMessage = (msg: string, type: 'success' | 'error' = 'success') => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), 5000);
  };

  const closeMessage = () => setMessage('');

  // 🚀 criar ou atualizar curso
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingCourse) {
        // atualização
        const updated: Course = {
          ...editingCourse,
          nome: formData.nome,
          descricao: formData.descricao,
        };

        setUpdatingId(editingCourse.idCurso);

        const resp = await coursesApi.atualizar(updated);

        if (resp.success) {
          setCursos(prev =>
            prev.map(c => (c.idCurso === updated.idCurso ? updated : c))
          );

          showMessage("Curso atualizado com sucesso!");
          setEditingCourse(null);
          setShowForm(false);
        } else {
          showMessage("Erro ao atualizar curso", "error");
        }
      } else {
        // criação
        const newCourse = {
          nome: formData.nome,
          descricao: formData.descricao,
          urlVideo: `https://youtube.com/placeholder-${Date.now()}`
        };

        const resp = await coursesApi.cadastrar(newCourse);

        if (resp.success) {
          showMessage("Curso criado com sucesso!");
          loadCursos();
          setShowForm(false);
        } else {
          showMessage("Erro ao criar curso", "error");
        }
      }

      setFormData({ nome: "", descricao: "" });
    } catch (err: any) {
      showMessage("Erro inesperado", "error");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleEdit = (curso: Course) => {
    setEditingCourse(curso);
    setFormData({
      nome: curso.nome,
      descricao: curso.descricao
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Tem certeza?")) return;

    const backup = cursos;

    setDeletingIds(prev => new Set(prev).add(id));
    setCursos(prev => prev.filter(c => c.idCurso !== id));

    const resp = await coursesApi.deletar(id);

    if (!resp.success) {
      setCursos(backup);
      showMessage("Erro ao deletar curso", "error");
    } else {
      showMessage("Curso deletado!");
    }

    setDeletingIds(prev => {
      const n = new Set(prev);
      n.delete(id);
      return n;
    });
  };

  const startCreate = () => {
    setEditingCourse(null);
    setFormData({ nome: "", descricao: "" });
    setShowForm(true);
  };

  const cancelForm = () => {
    setEditingCourse(null);
    setShowForm(false);
    setFormData({ nome: "", descricao: "" });
  };

  if (loading) return <div className="pt-[12%] text-center text-xl">Carregando...</div>;

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-6">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link to="/cursos" className="underline text-primary mb-4 block">← Voltar</Link>
            <h1 className="text-4xl font-bold">Gerenciar Cursos</h1>
            <p className="text-muted-foreground">Crie, edite e remova cursos</p>
          </div>

          <Button onClick={startCreate} className="bg-primary text-white">
            Novo Curso
          </Button>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg border ${messageType === 'success'
              ? "bg-green-50 text-green-700 border-green-200"
              : "bg-red-50 text-red-700 border-red-200"
            }`}
          >
            <button onClick={closeMessage} className="float-right">✕</button>
            {message}
          </div>
        )}

        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>{editingCourse ? "Editar Curso" : "Novo Curso"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label>Nome</label>
                  <Input
                    value={formData.nome}
                    onChange={e => setFormData({ ...formData, nome: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label>Descrição</label>
                  <Textarea
                    value={formData.descricao}
                    onChange={e => setFormData({ ...formData, descricao: e.target.value })}
                    required
                  />
                </div>

                <div className="flex gap-2">
                  <Button type="submit">
                    {editingCourse ? "Atualizar" : "Criar"}
                  </Button>
                  <Button variant="outline" onClick={cancelForm}>Cancelar</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {!cursos.length ? (
          <Card><CardContent className="py-16 text-center">Nenhum curso encontrado</CardContent></Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cursos.map(curso => (
              <Card key={curso.idCurso}>
                <CardHeader>
                  <CardTitle>{curso.nome}</CardTitle>
                  <Badge>Iniciante</Badge>
                </CardHeader>

                <CardContent>
                  <p className="mb-4">{curso.descricao}</p>

                  <p className="text-xs text-muted-foreground mb-4">
                    Criado em {new Date(curso.dataCriacao).toLocaleDateString("pt-BR")}
                  </p>

                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => handleEdit(curso)}>Editar</Button>
                    <Button
                      variant="outline"
                      className="bg-red-50 text-red-600"
                      onClick={() => handleDelete(curso.idCurso)}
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
