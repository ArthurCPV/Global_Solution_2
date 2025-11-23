import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { authApi, usersApi } from "@/services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: any) => void;
}

const AuthModal = ({ isOpen, onClose, onLoginSuccess }: AuthModalProps) => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [loginData, setLoginData] = useState({ email: "", senha: "" });

  const [registerData, setRegisterData] = useState({
    nome: "",
    email: "",
    cpf: "",
    numeroTelefone: "",
    senha: "",
  });

  useEffect(() => {
    if (isOpen) {
      setError("");
      setMode("login");
    }
  }, [isOpen]);

  /* ----------------------------------------
        LOGIN CORRIGIDO
  ----------------------------------------- */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const resp = await authApi.login(loginData);

    console.warn("DEBUG LOGIN RESPONSE:", resp);

    if (resp.success && resp.data) {
      const user = resp.data;

      localStorage.setItem(
        "currentUserId",
        user.idUsuario?.toString() || user.id?.toString() || ""
      );
      localStorage.setItem("currentUser", JSON.stringify(user));

      onLoginSuccess(user);
      onClose();
    } else {
      setError(resp.error || "Credenciais inválidas");
    }

    setLoading(false);
  };

  /* ----------------------------------------
        REGISTRO CORRIGIDO
  ----------------------------------------- */
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const resp = await authApi.cadastrar(registerData);

    if (!resp.success) {
      setError(resp.error || "Erro ao cadastrar.");
      setLoading(false);
      return;
    }

    // Busca user por email após cadastro
    const userResp = await usersApi.buscarPorEmail(registerData.email);
    if (userResp.success && userResp.data) {
      const user = userResp.data;
      localStorage.setItem("currentUserId", user.idUsuario?.toString() || "");
      localStorage.setItem("currentUser", JSON.stringify(user));
      onLoginSuccess(user);
      onClose();
    } else {
      setError("Cadastro feito! Agora entre na sua conta.");
      setMode("login");
    }

    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUserId");
    localStorage.removeItem("currentUser");
    onLoginSuccess(null);
  };

  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

  if (!isOpen) return null;

  /* ----------------------------------------
        MODAL
  ----------------------------------------- */
  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-lg" onClick={onClose} />

      <div className="relative bg-gradient-to-r from-blue-900 via-purple-900 to-pink-700 border border-purple-500/30 rounded-2xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto text-white p-8">
        {currentUser ? (
          <>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                {(currentUser.nome || currentUser.name || "U").charAt(0)}
              </div>
              <h2 className="text-2xl font-bold">{currentUser.nome || currentUser.name}</h2>
              <p className="text-gray-300">{currentUser.email}</p>
            </div>

            <div className="mt-6">
              <Button
                onClick={handleLogout}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Sair
              </Button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-bold text-center mb-6">Bem-vindo!</h2>

            <div className="flex mb-6 bg-white/10 rounded-xl">
              <Button
                className="flex-1"
                variant={mode === "login" ? "default" : "ghost"}
                onClick={() => setMode("login")}
              >
                Entrar
              </Button>
              <Button
                className="flex-1"
                variant={mode === "register" ? "default" : "ghost"}
                onClick={() => setMode("register")}
              >
                Criar Conta
              </Button>
            </div>

            {error && (
              <div className="p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm mb-4">
                {error}
              </div>
            )}

            {mode === "login" ? (
              <form onSubmit={handleLogin} className="space-y-5">
                <Input
                  placeholder="Email"
                  value={loginData.email}
                  onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                  required
                />
                <Input
                  type="password"
                  placeholder="Senha"
                  value={loginData.senha}
                  onChange={(e) => setLoginData({ ...loginData, senha: e.target.value })}
                  required
                />

                <Button className="w-full" disabled={loading}>
                  {loading ? "Entrando..." : "Entrar"}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-5">
                <Input
                  placeholder="Nome"
                  value={registerData.nome}
                  onChange={(e) => setRegisterData({ ...registerData, nome: e.target.value })}
                  required
                />
                <Input
                  placeholder="CPF"
                  value={registerData.cpf}
                  onChange={(e) => setRegisterData({ ...registerData, cpf: e.target.value })}
                  required
                />
                <Input
                  placeholder="Telefone"
                  value={registerData.numeroTelefone}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, numeroTelefone: e.target.value })
                  }
                  required
                />
                <Input
                  placeholder="Email"
                  value={registerData.email}
                  type="email"
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  required
                />
                <Input
                  placeholder="Senha"
                  type="password"
                  value={registerData.senha}
                  onChange={(e) => setRegisterData({ ...registerData, senha: e.target.value })}
                  required
                />

                <Button className="w-full" disabled={loading}>
                  {loading ? "Criando..." : "Criar Conta"}
                </Button>
              </form>
            )}
          </>
        )}

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl text-gray-300 hover:text-white"
        >
          ✕
        </button>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AuthModal;