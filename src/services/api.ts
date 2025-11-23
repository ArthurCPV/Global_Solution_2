import type { Course, User, ApiResponse } from "@/types";

const API_BASE_URL = "https://avgtech-java-gs.onrender.com";

/* -----------------------------------------------------
   HASH DE SENHA (se quiser ativar no cadastro depois)
------------------------------------------------------ */
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/* -----------------------------------------------------
   FUNÇÃO CENTRAL DE REQUISIÇÃO (CORRIGIDA)
------------------------------------------------------ */
async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...options?.headers,
      },
      ...options,
    });

    let data: any = null;

    // Tentativa de ler JSON — MAS com fallback para texto
    const rawText = await response.text();
    try {
      data = rawText ? JSON.parse(rawText) : null;
    } catch {
      // Se não for JSON, retorna como texto mesmo
      data = rawText;
    }

    if (!response.ok) {
      return {
        success: false,
        data: {} as T,
        error: typeof data === "string" ? data : "Erro na requisição",
      };
    }

    return { success: true, data };
  } catch (err) {
    return {
      success: false,
      data: {} as T,
      error: err instanceof Error ? err.message : "Erro desconhecido",
    };
  }
}

/* -----------------------------------------------------
   AUTENTICAÇÃO (LOGIN REESCRITO)
------------------------------------------------------ */
export const authApi = {
  cadastrar: (user: any) =>
    fetchApi("/autenticacao/cadastrar", {
      method: "POST",
      body: JSON.stringify(user),
    }),

  login: async (credentials: { email: string; senha: string }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/autenticacao/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(credentials),
      });

      const status = response.status;
      const raw = await response.text();

      let data: any = null;
      try {
        data = raw ? JSON.parse(raw) : null;
      } catch {
        data = raw; // Mantém como string se não for JSON
      }

      if (!response.ok) {
        return {
          success: false,
          data: {} as any,
          error: data?.message || data?.error || `HTTP ${status}`,
        };
      }

      // Se for string de sucesso, busca o user por email
      if (typeof data === "string" && data.includes("Login realizado com sucesso")) {
        const userResp = await usersApi.buscarPorEmail(credentials.email);
        if (userResp.success && userResp.data) {
          return { success: true, data: userResp.data };
        } else {
          return { success: false, data: {} as any, error: "Usuário não encontrado após login" };
        }
      }

      // Lógica original para objetos
      const user =
        data?.usuario ??
        data?.user ??
        (data?.token ? data.usuario : null) ??
        (data && typeof data === "object" ? data : null);

      if (!user) {
        return { success: false, data: {} as any, error: "Resposta inválida do servidor" };
      }

      return { success: true, data: user };
    } catch (err: any) {
      return { success: false, data: {} as any, error: err?.message || "Erro de rede" };
    }
  },
};

/* -----------------------------------------------------
   USUÁRIOS
------------------------------------------------------ */
export const usersApi = {
  listar: () => fetchApi<User[]>("/usuario"),

  buscarPorId: (id: number) => fetchApi<User>(`/usuario/${id}`),

  buscarPorEmail: (email: string) => fetchApi<User>(`/usuario/email/${email}`),

  buscarPorCpf: (cpf: string) => fetchApi<User>(`/usuario/cpf/${cpf}`),

  atualizar: (user: Partial<User>) => {
    const filtered = Object.fromEntries(
      Object.entries(user).filter(([_, v]) => v !== "" && v !== null && v !== undefined)
    );
    return fetchApi<User>("/usuario", {
      method: "PUT",
      body: JSON.stringify(filtered),
    });
  },

  deletar: (id: number) => fetchApi(`/usuario/${id}`, { method: "DELETE" }),
};

/* -----------------------------------------------------
   CURSOS — refeito com adaptação automática
------------------------------------------------------ */
export const coursesApi = {
  listar: async () => {
    try {
      const resp = await fetch(`${API_BASE_URL}/curso/listar`);
      if (!resp.ok) throw new Error("Erro ao buscar cursos");

      const data = await resp.json();

      const adaptado: Course[] = data.map((curso: any) => ({
        idCurso: curso.idCurso,
        nomeCurso: curso.nome,
        descricao: curso.descricao,
        categoria: "Tecnologia",
        duracao: undefined,
        nivel: "Iniciante",
        preco: undefined,
        instrutor: "Professor Especialista",
        thumbnail: `https://via.placeholder.com/600x400/1e40af/ffffff?text=${encodeURIComponent(
          curso.nome || "Curso"
        )}`,
        urlVideo: curso.urlVideo,
        dataCriacao: curso.dataCriacao,
      }));

      return { success: true, data: adaptado };
    } catch (err) {
      console.warn("Erro na API. Usando mock...");
      const { mockCourses } = await import("@/services/mockCourses");
      return { success: true, data: mockCourses };
    }
  },

  buscarPorId: async (id: number) => {
    try {
      const resp = await fetch(`${API_BASE_URL}/curso/id/${id}`);
      if (!resp.ok) throw new Error("Erro ao buscar curso");

      const curso = await resp.json();

      const adaptado: Course = {
        idCurso: curso.idCurso,
        nomeCurso: curso.nome,
        descricao: curso.descricao,
        categoria: "Tecnologia",
        nivel: "Iniciante",
        duracao: undefined,
        preco: undefined,
        instrutor: "Professor Especialista",
        thumbnail: `https://via.placeholder.com/600x400/1e40af/ffffff?text=${encodeURIComponent(
          curso.nome || "Curso"
        )}`,
        urlVideo: curso.urlVideo,
        dataCriacao: curso.dataCriacao,
      };

      return { success: true, data: adaptado };
    } catch {
      return { success: false, data: {} as Course, error: "Erro ao buscar curso" };
    }
  },

  cadastrar: (curso: Omit<Course, "idCurso">) =>
    fetchApi("/curso/cadastrar", { method: "POST", body: JSON.stringify(curso) }),

  atualizar: (curso: Partial<Course>) =>
    fetchApi("/curso/atualizar", { method: "PUT", body: JSON.stringify(curso) }),

  deletar: (id: number) =>
    fetchApi(`/curso/deletar/${id}`, { method: "DELETE" }),
};

/* -----------------------------------------------------
   MATRÍCULAS
------------------------------------------------------ */
export const matriculaApi = {
  matricular: (idUsuario: number, idCurso: number) =>
    fetchApi(`/matricula/usuario/${idUsuario}/curso/${idCurso}`, { method: "POST" }),

  remover: (idUsuario: number, idCurso: number) =>
    fetchApi(`/matricula/usuario/${idUsuario}/curso/${idCurso}`, { method: "DELETE" }),

  cursosDoUsuario: (idUsuario: number) =>
    fetchApi(`/matricula/usuario/${idUsuario}/cursos`),

  usuariosDoCurso: (idCurso: number) =>
    fetchApi(`/matricula/curso/${idCurso}/usuarios`),

  listar: () => fetchApi("/matricula"),
};