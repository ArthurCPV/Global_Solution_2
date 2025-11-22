import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { usersApi, authApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/types";

const GerenciarUsuarios = () => {
  const [usuarios, setUsuarios] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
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
    senhaConfirmacao: '' // Senha atual para confirmar edição
  });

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
    setTimeout(() => setMessage(''), 8000);
  };

  const closeMessage = () => {
    setMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const userData = {
      nome: formData.nome,
      email: formData.email,
      cpf: formData.cpf,
      numeroTelefone: formData.numeroTelefone,
      senha: formData.senha
    };

    try {
      let resp;
      if (editingUser) {
        // Update existing user
        const updateData: any = {
          idUsuario: editingUser.idUsuario,
          nome: formData.nome,
          email: formData.email,
          cpf: formData.cpf,
          numeroTelefone: formData.numeroTelefone,
          senha: formData.senha.trim() !== "" ? formData.senha : formData.senhaConfirmacao
        };

        resp = await usersApi.atualizar(updateData);
        if (resp.success) {
          showMessage('✅ Usuário atualizado com sucesso!');
          loadUsuarios();
          setEditingUser(null);
          setShowForm(false);
        } else {
          showMessage(`❌ Erro ao atualizar usuário: ${resp.error || resp.message || "Dados inválidos"}`, 'error');
        }
      } else {
        // Create new user
        resp = await authApi.cadastrar(userData);
        if (resp.success) {
          showMessage('✅ Usuário criado com sucesso!');
          loadUsuarios();
          setShowForm(false);
        } else {
          showMessage(`❌ Erro ao criar usuário: ${resp.message || "Verifique se todos os campos estão preenchidos corretamente"}`, 'error');
        }
      }

      // Reset form
      setFormData({
        nome: '',
        email: '',
        cpf: '',
        numeroTelefone: '',
        senha: '',
        senhaConfirmacao: ''
      });
    } catch (error: any) {
      console.error('Erro na operação:', error);
      showMessage(`❌ Erro na operação: ${error.message || 'Erro interno do servidor'}`, 'error');
    }
  };

  // CORREÇÃO: Usar user.nome em vez de user.name
  const handleEdit = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
    setFormData({
      nome: user.nome || '',
      email: user.email || '',
      cpf: user.cpf || '',
      numeroTelefone: user.numeroTelefone || '',
      senha: '', // Não mostrar senha existente por segurança
      senhaConfirmacao: '' // Campo para confirmação
    });
  };

  // CORREÇÃO: Aceitar idUsuario como parâmetro
  const handleDelete = async (idUsuario: number) => {
    if (!confirm('Tem certeza que deseja deletar este usuário? Esta ação não pode ser desfeita.')) return;

    try {
      const resp = await usersApi.deletar(idUsuario);
      if (resp.success) {
        showMessage('✅ Usuário deletado com sucesso!');
        loadUsuarios();
      } else {
        showMessage(`❌ Erro ao deletar usuário: ${resp.error || resp.message || "Usuário não encontrado ou já foi deletado"}`, 'error');
      }
    } catch (error: any) {
      console.error('Erro ao deletar usuário:', error);
      showMessage(`❌ Erro ao deletar usuário: ${error.message || 'Erro interno do servidor'}`, 'error');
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
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Link
              to="/integrantes"
              className="inline-flex items-center gap-2 text-primary underline mb-4 block"
            >
              ← Voltar para Integrantes
            </Link>
            <h1 className="text-4xl font-bold">Gerenciar Usuários</h1>
            <p className="text-muted-foreground mt-2">Gerencie todos os usuários da plataforma</p>
          </div>

          <Button
            onClick={startCreate}
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
          >
            Novo Usuário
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
              <CardTitle>{editingUser ? 'Editar Usuário' : 'Novo Usuário'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Nome Completo</label>
                    <Input
                      value={formData.nome}
                      onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      placeholder="Digite o nome completo"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="email@exemplo.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">CPF</label>
                    <Input
                      value={formData.cpf}
                      onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                      placeholder="000.000.000-00"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Telefone</label>
                    <Input
                      value={formData.numeroTelefone}
                      onChange={(e) => setFormData({ ...formData, numeroTelefone: e.target.value })}
                      placeholder="(00) 00000-0000"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-1 gap-4">
                  <div>
                    <label className="text-sm font-medium">
                      {editingUser ? 'Nova Senha (opcional)' : 'Senha'}
                    </label>
                    <Input
                      type="password"
                      value={formData.senha}
                      onChange={(e) => setFormData({ ...formData, senha: e.target.value })}
                      placeholder={editingUser ? "Deixe vazio para manter a senha atual" : "Digite uma senha segura"}
                      required={!editingUser}
                    />
                  </div>
                  {editingUser && (
                    <div>
                      <label className="text-sm font-medium">
                        Confirmação da Senha Atual
                      </label>
                      <Input
                        type="password"
                        value={formData.senhaConfirmacao}
                        onChange={(e) => setFormData({ ...formData, senhaConfirmacao: e.target.value })}
                        placeholder="Digite a senha atual para confirmar"
                      required={!!editingUser}
                      />
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button type="submit" className="bg-primary hover:bg-primary/90">
                    {editingUser ? 'Atualizar' : 'Criar'} Usuário
                  </Button>
                  <Button type="button" variant="outline" onClick={cancelForm}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Users List */}
        {!usuarios.length ? (
          <Card>
            <CardContent className="text-center py-20">
              <h3 className="text-xl font-semibold mb-2">Nenhum usuário encontrado</h3>
              <p className="text-muted-foreground">Comece criando seu primeiro usuário.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {usuarios.map((usuario) => (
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
              <CardContent>
                <h3 className="text-lg font-bold mb-2">
                  {usuario.nome || 'Usuário'}
                </h3>
                <p className="text-muted-foreground text-sm mb-2">
                  Email: {usuario.email || 'Não informado'}
                </p>
                <p className="text-sm mb-2">
                  <strong>ID:</strong> {usuario.idUsuario}
                </p>
                {usuario.cpf && (
                  <p className="text-sm mb-2">
                    <strong>CPF:</strong> {usuario.cpf}
                  </p>
                )}
                  {usuario.numeroTelefone && (
                    <p className="text-sm mb-2">
                      <strong>Telefone:</strong> {usuario.numeroTelefone}
                    </p>
                  )}
                  {usuario.dataCriacao && (
                    <p className="text-xs text-muted-foreground mb-4">
                      Cadastro: {new Date(usuario.dataCriacao).toLocaleDateString('pt-BR')}
                    </p>
                  )}

                  <div className="flex gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(usuario)}
                      className="flex-1"
                    >
                      Editar
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(usuario.idUsuario)}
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

export default GerenciarUsuarios;
