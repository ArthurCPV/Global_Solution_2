import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { usersApi, authApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/types";
import { useAuth } from "@/context/AuthContext"; // Added

const GerenciarUsuarios = () => {
  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingIds, setDeletingIds] = useState<Set<number>>(new Set());
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [message, setMessage] = useState<string>('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    cpf: '',
    numeroTelefone: '',
    senha: '',
    senhaConfirmacao: ''
  });
  const { getCurrentUserId, refreshUser } = useAuth(); // Added

  useEffect(() => {
    loadUsuarios();
  }, []);

  const loadUsuarios = async () => {
    setLoading(true);
    const resp = await usersApi.listar();
    if (resp.success) {
      setUsuarios(resp.data);
    }
    setLoading(false);
  };

  const showMessage = (message: string, type: 'success' | 'error' = 'success') => {
    setMessage(message);
    setMessageType(type);
    setTimeout(() => setMessage(''), 5000);
  };

  const closeMessage = () => {
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      let resp;
      if (editingUser) {
        const updateData: any = {
          idUsuario: editingUser.idUsuario,
          nome: formData.nome || editingUser.nome,
          email: formData.email || editingUser.email,
          cpf: formData.cpf || editingUser.cpf,
          numeroTelefone: formData.numeroTelefone || editingUser.numeroTelefone,
          senha: formData.senha.trim() !== "" ? formData.senha : editingUser.senha,
          dataCriacao: editingUser.dataCriacao
        };

        const id = editingUser.idUsuario;
        setUpdatingId(id);

        const updatedUser = { ...editingUser, ...updateData };
        setUsuarios(prev => prev.map(u => u.idUsuario === id ? updatedUser : u));

        resp = await usersApi.atualizar(updateData);
        if (resp.success) {
          showMessage('✅ Usuário atualizado com sucesso!');
          setEditingUser(null);
          setShowForm(false);

          // If edited user is logged in, refresh header
          if (id === getCurrentUserId()) {
            refreshUser();
            window.dispatchEvent(new Event('userUpdated')); // Broadcast update
          }
        } else {
          setUsuarios(prev => prev.map(u => u.idUsuario === id ? editingUser : u));
          showMessage(`❌ Erro ao atualizar: ${resp.error || 'Dados inválidos'}`, 'error');
        }
      } else {
        const userData = {
          nome: formData.nome,
          email: formData.email,
          cpf: formData.cpf,
          numeroTelefone: formData.numeroTelefone,
          senha: formData.senha
        };
        resp = await authApi.cadastrar(userData);
        if (resp.success) {
          showMessage('✅ Usuário criado com sucesso!');
          loadUsuarios();
          setShowForm(false);
        } else {
          showMessage(`❌ Erro ao criar: ${resp.error || 'Verifique os campos'}`, 'error');
        }
      }

      setFormData({
        nome: '',
        email: '',
        cpf: '',
        numeroTelefone: '',
        senha: '',
        senhaConfirmacao: ''
      });
    } catch (error: any) {
      if (editingUser) {
        setUsuarios(prev => prev.map(u => u.idUsuario === editingUser.idUsuario ? editingUser : u));
      }
      showMessage(`❌ Erro: ${error.message || 'Servidor indisponível'}`, 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
    setFormData({
      nome: user.nome || '',
      email: user.email || '',
      cpf: user.cpf || '',
      numeroTelefone: user.numeroTelefone || '',
      senha: '',
      senhaConfirmacao: ''
    });
  };

  const handleDelete = async (idUsuario: number) => {
    if (!confirm('Tem certeza? Esta ação não pode ser desfeita.')) return;

    const usuarioIndex = usuarios.findIndex(u => u.idUsuario === idUsuario);
    if (usuarioIndex === -1) return;

    const usuarioToDelete = usuarios[usuarioIndex];

    setDeletingIds(prev => new Set(prev).add(idUsuario));
    setUsuarios(prev => prev.filter(u => u.idUsuario !== idUsuario));

    try {
      const resp = await usersApi.deletar(idUsuario);
      console.log("DELETE RESPONSE:", resp);

      if (resp.success) {
        showMessage('✅ Usuário deletado com sucesso!');
      } else {
        setUsuarios(prev => [...prev.slice(0, usuarioIndex), usuarioToDelete, ...prev.slice(usuarioIndex)]);
        showMessage(`❌ Erro ao deletar: ${resp.error || 'Falha no servidor'}`, 'error');
      }
    } catch (error: any) {
      setUsuarios(prev => [...prev.slice(0, usuarioIndex), usuarioToDelete, ...prev.slice(usuarioIndex)]);
      showMessage(`❌ Erro de rede ao deletar`, 'error');
    } finally {
      setDeletingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(idUsuario);
        return newSet;
      });
    }
  };

  const startCreate = () => {
    setEditingUser(null);
    setShowForm(true);
    setFormData({
      nome: '',
      email: '',
      cpf: '',
      numeroTelefone: '',
      senha: '',
      senhaConfirmacao: ''
    });
  };

  const cancelForm = () => {
    setEditingUser(null);
    setShowForm(false);
    setFormData({
      nome: '',
      email: '',
      cpf: '',
      numeroTelefone: '',
      senha: '',
      senhaConfirmacao: ''
    });
  };

  if (loading) {
    return <div className="text-center pt-[12%] text-xl">Carregando usuários...</div>;
  }

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link to="/integrantes" className="inline-flex items-center gap-2 text-primary underline mb-4 block">
              ← Voltar para Integrantes
            </Link>
            <h1 className="text-4xl font-bold">Gerenciar Usuários</h1>
            <p className="text-muted-foreground mt-2">Gerencie todos os usuários da plataforma</p>
          </div>
          <Button onClick={startCreate} className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
            Novo Usuário
          </Button>
        </div>

        {message && (
          <div className={`mb-6 p-4 rounded-lg text-sm relative ${
            messageType === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
          }`}>
            <button onClick={closeMessage} className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors" title="Fechar">
              ✕
            </button>
            {message}
          </div>
        )}

        {showForm && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>{editingUser ? 'Editar Usuário' : 'Novo Usuário'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Nome Completo</label>
                    <Input value={formData.nome} onChange={(e) => setFormData({ ...formData, nome: e.target.value })} placeholder="Digite o nome completo" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="email@exemplo.com" required />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">CPF</label>
                    <Input value={formData.cpf} onChange={(e) => setFormData({ ...formData, cpf: e.target.value })} placeholder="000.000.000-00" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Telefone</label>
                    <Input value={formData.numeroTelefone} onChange={(e) => setFormData({ ...formData, numeroTelefone: e.target.value })} placeholder="(00) 00000-0000" required />
                  </div>
                </div>
                <div className="grid md:grid-cols-1 gap-4">
                  <div>
                    <label className="text-sm font-medium">{editingUser ? 'Nova Senha (opcional)' : 'Senha'}</label>
                    <Input type="password" value={formData.senha} onChange={(e) => setFormData({ ...formData, senha: e.target.value })} placeholder={editingUser ? "Deixe vazio para manter" : "Senha segura"} />
                  </div>
                  {editingUser && (
                    <div>
                      <label className="text-sm font-medium">Confirmação Senha Atual</label>
                      <Input type="password" value={formData.senhaConfirmacao} onChange={(e) => setFormData({ ...formData, senhaConfirmacao: e.target.value })} placeholder="Senha atual para confirmar" required />
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button type="submit" disabled={!!updatingId} className="bg-primary hover:bg-primary/90">
                    {updatingId ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                        {editingUser ? 'Atualizando...' : 'Criando...'}
                      </span>
                    ) : (
                      editingUser ? 'Atualizar' : 'Criar'
                    )} Usuário
                  </Button>
                  <Button type="button" variant="outline" onClick={cancelForm} disabled={!!updatingId}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {!usuarios.length ? (
          <Card>
            <CardContent className="text-center py-20">
              <h3 className="text-xl font-semibold mb-2">Nenhum usuário encontrado</h3>
              <p className="text-muted-foreground">Crie o primeiro!</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {usuarios.map((usuario) => {
              const isDeleting = deletingIds.has(usuario.idUsuario);
              return (
                <Card key={usuario.idUsuario} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-2">{usuario.nome || 'Usuário'}</CardTitle>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="secondary">Usuário</Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground text-sm mb-2">Email: {usuario.email || 'N/I'}</p>
                    <p className="text-sm mb-2"><strong>ID:</strong> {usuario.idUsuario}</p>
                    {usuario.cpf && <p className="text-sm mb-2"><strong>CPF:</strong> {usuario.cpf}</p>}
                    {usuario.numeroTelefone && <p className="text-sm mb-2"><strong>Telefone:</strong> {usuario.numeroTelefone}</p>}
                    {usuario.dataCriacao && (
                      <p className="text-xs text-muted-foreground mb-4">
                        Cadastro: {new Date(usuario.dataCriacao).toLocaleDateString('pt-BR')}
                      </p>
                    )}
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(usuario)} className="flex-1" disabled={isDeleting}>
                        Editar
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDelete(usuario.idUsuario)} className="flex-1 bg-red-50 hover:bg-red-100 hover:text-red-700" disabled={isDeleting}>
                        {isDeleting ? (
                          <span className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                            Deletando...
                          </span>
                        ) : (
                          'Deletar'
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default GerenciarUsuarios;