import { useState, useEffect } from "react";
import { createPortal } from "react-dom"; 
import { authApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
        const loginResponse = await authApi.login({
          email: registerData.email,
          senha: registerData.senha,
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

  // Conteúdo do modal
  const modalContent = (
    <div
      className="
        fixed inset-0 w-full h-full z-[9999] 
        flex items-center justify-center p-4
        pointer-events-auto overflow-hidden
      "
    >
      {/* Overlay com blur mais forte e opacidade maior para ser aparente */}
      <div
        className="
          absolute inset-0 bg-black/60 backdrop-blur-lg 
          pointer-events-auto transition-all duration-300 ease-in-out
        "
        onClick={onClose}
      />

      {/* Painel centralizado, visível por completo */}
      <div
        className="
          relative bg-gradient-to-r from-blue-900 via-purple-900 to-pink-700 
          border border-purple-500/30 rounded-2xl shadow-2xl shadow-[0_0_20px_rgba(168,85,247,0.3)]
          w-full max-w-md mx-auto my-8 
          max-h-[90vh] overflow-y-auto text-white
          transition-all duration-300 ease-in-out scale-100 opacity-100
          hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]
          pointer-events-auto
        "
      >
        {currentUser ? (
          <div className="p-8">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl font-bold text-white mx-auto mb-4 shadow-lg">
                {(currentUser.nome || currentUser.name || 'U').charAt(0).toUpperCase()}
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">
                {currentUser.nome || currentUser.name}
              </h2>
              <p className="text-gray-300">{currentUser.email}</p>
            </div>

            <div className="space-y-3 text-sm mb-6">
              <div className="p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                <p><strong>ID:</strong> {currentUser.idUsuario || currentUser.id}</p>
                {currentUser.cpf && <p><strong>CPF:</strong> {currentUser.cpf}</p>}
                {currentUser.numeroTelefone && <p><strong>Telefone:</strong> {currentUser.numeroTelefone}</p>}
              </div>
            </div>

            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full hover:bg-red-600/20 hover:text-red-300 hover:border-red-500/50 transition-colors"
            >
              Sair da Conta
            </Button>
          </div>
        ) : (
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                Bem-vindo à AVGTech
              </h2>
              <p className="text-gray-300">Entre em sua conta para acessar cursos incríveis</p>
            </div>

            <div className="flex space-x-1 mb-8 bg-white/10 p-1 rounded-xl backdrop-blur-sm">
              <Button
                variant={mode === 'login' ? 'default' : 'ghost'}
                className="flex-1 text-sm font-medium hover:bg-white/20 transition-colors"
                onClick={() => setMode('login')}
              >
                Entrar
              </Button>
              <Button
                variant={mode === 'register' ? 'default' : 'ghost'}
                className="flex-1 text-sm font-medium hover:bg-white/20 transition-colors"
                onClick={() => setMode('register')}
              >
                Criar Conta
              </Button>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/50 text-red-300 rounded-xl text-sm">
                {error}
              </div>
            )}

            {mode === "login" ? (
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Email</label>
                  <Input
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    placeholder="seu@email.com"
                    className="h-12 text-base bg-white/10 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Senha</label>
                  <Input
                    type="password"
                    value={loginData.senha}
                    onChange={(e) => setLoginData({ ...loginData, senha: e.target.value })}
                    placeholder="Sua senha"
                    className="h-12 text-base bg-white/10 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all"
                  disabled={loading}
                >
                  {loading ? "Entrando..." : "Entrar na Conta"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Nome Completo</label>
                  <Input
                    value={registerData.nome}
                    onChange={(e) => setRegisterData({ ...registerData, nome: e.target.value })}
                    placeholder="Seu nome completo"
                    className="h-12 text-base bg-white/10 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">CPF</label>
                  <Input
                    value={registerData.cpf}
                    onChange={(e) => setRegisterData({ ...registerData, cpf: e.target.value })}
                    placeholder="000.000.000-00"
                    className="h-12 text-base bg-white/10 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Telefone</label>
                  <Input
                    value={registerData.numeroTelefone}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, numeroTelefone: e.target.value })
                    }
                    placeholder="(00) 00000-0000"
                    className="h-12 text-base bg-white/10 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Email</label>
                  <Input
                    type="email"
                    value={registerData.email}
                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                    placeholder="seu@email.com"
                    className="h-12 text-base bg-white/10 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Senha</label>
                  <Input
                    type="password"
                    value={registerData.senha}
                    onChange={(e) => setRegisterData({ ...registerData, senha: e.target.value })}
                    placeholder="Crie uma senha segura"
                    className="h-12 text-base bg-white/10 border-purple-500/30 text-white placeholder-gray-400 focus:border-purple-500"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all"
                  disabled={loading}
                >
                  {loading ? "Criando Conta..." : "Criar Minha Conta"}
                </Button>
              </form>
            )}
          </div>
        )}

        <button
          onClick={onClose}
          className="
            absolute top-4 right-4 w-8 h-8 
            bg-white/10 hover:bg-white/20 
            text-gray-200 rounded-full 
            flex items-center justify-center 
            transition-all duration-200 hover:rotate-90
          "
        >
          ✕
        </button>
      </div>
    </div>
  );

  // Use portal para renderizar no body, garantindo full-screen e visibilidade total
  return createPortal(modalContent, document.body);
};

export default AuthModal;