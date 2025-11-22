import { useState, useEffect } from "react";
import { authApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: any) => void;
}

const AuthModal = ({ isOpen, onClose, onLoginSuccess }: AuthModalProps) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');

  const [loginData, setLoginData] = useState({
    email: '',
    senha: ''
  });

  const [registerData, setRegisterData] = useState({
    nome: '',
    email: '',
    cpf: '',
    numeroTelefone: '',
    senha: ''
  });

  useEffect(() => {
    if (isOpen) {
      setError('');
      setMode('login');
    }
  }, [isOpen]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authApi.login(loginData);
      if (response.success && response.data) {
        const user = response.data as any;
        // Armazenar usuário no localStorage
        localStorage.setItem('currentUserId', user.idUsuario?.toString() || user.id?.toString() || '');
        localStorage.setItem('currentUser', JSON.stringify(user));

        onLoginSuccess(user);
        onClose();
      } else {
        setError('Credenciais inválidas');
      }
    } catch (err) {
      setError('Erro ao fazer login');
    }
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authApi.cadastrar(registerData);
      if (response.success) {
        // Após cadastro, fazer login automático
        const loginResponse = await authApi.login({
          email: registerData.email,
          senha: registerData.senha
        });

        if (loginResponse.success && loginResponse.data) {
          const user = loginResponse.data as any;
          localStorage.setItem('currentUserId', user.idUsuario?.toString() || user.id?.toString() || '');
          localStorage.setItem('currentUser', JSON.stringify(user));

          onLoginSuccess(user);
          onClose();
        } else {
          setError('Cadastro realizado! Faça login para continuar.');
          setMode('login');
        }
      } else {
        setError('Erro no cadastro. Verifique os dados.');
      }
    } catch (err) {
      setError('Erro ao criar conta');
    }
    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUserId');
    localStorage.removeItem('currentUser');
    onLoginSuccess(null);
  };

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-card border border-border rounded-lg shadow-2xl w-full max-w-md">
        {currentUser ? (
          // Usuário logado - mostrar perfil
          <div className="p-6 space-y-4">
            <h2 className="text-2xl font-bold text-center">Perfil</h2>
            <Card>
              <CardHeader>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
                    {(currentUser.nome || currentUser.name || 'U').charAt(0).toUpperCase()}
                  </div>
                  <h3 className="font-bold text-lg">{currentUser.nome || currentUser.name}</h3>
                  <p className="text-muted-foreground">{currentUser.email}</p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm mb-4">
                  <p><strong>ID:</strong> {currentUser.idUsuario || currentUser.id}</p>
                  {(currentUser as any).cpf && <p><strong>CPF:</strong> {(currentUser as any).cpf}</p>}
                  {(currentUser as any).numeroTelefone && <p><strong>Telefone:</strong> {(currentUser as any).numeroTelefone}</p>}
                </div>

                <Button onClick={handleLogout} variant="outline" className="w-full">
                  Sair
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          // Login/Cadastro
          <div className="p-6">
            <div className="flex space-x-1 mb-6 bg-muted rounded-lg p-1">
              <Button
                variant={mode === 'login' ? 'default' : 'ghost'}
                className="flex-1"
                onClick={() => setMode('login')}
              >
                Login
              </Button>
              <Button
                variant={mode === 'register' ? 'default' : 'ghost'}
                className="flex-1"
                onClick={() => setMode('register')}
              >
                Cadastrar
              </Button>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm">
                {error}
              </div>
            )}

            {mode === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    placeholder="seu@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Senha</label>
                  <Input
                    type="password"
                    value={loginData.senha}
                    onChange={(e) => setLoginData({ ...loginData, senha: e.target.value })}
                    placeholder="Digite sua senha"
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Entrando...' : 'Entrar'}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Nome Completo</label>
                  <Input
                    value={registerData.nome}
                    onChange={(e) => setRegisterData({ ...registerData, nome: e.target.value })}
                    placeholder="Seu nome completo"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-sm font-medium">CPF</label>
                    <Input
                      value={registerData.cpf}
                      onChange={(e) => setRegisterData({ ...registerData, cpf: e.target.value })}
                      placeholder="000.000.000-00"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Telefone</label>
                    <Input
                      value={registerData.numeroTelefone}
                      onChange={(e) => setRegisterData({ ...registerData, numeroTelefone: e.target.value })}
                      placeholder="(00) 00000-0000"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    value={registerData.email}
                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                    placeholder="seu@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Senha</label>
                  <Input
                    type="password"
                    value={registerData.senha}
                    onChange={(e) => setRegisterData({ ...registerData, senha: e.target.value })}
                    placeholder="Digite uma senha segura"
                    required
                  />
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Criando conta...' : 'Criar Conta'}
                </Button>
              </form>
            )}
          </div>
        )}

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default AuthModal;
