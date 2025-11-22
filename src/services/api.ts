// src/services/api.ts
import type { Course, User, ApiResponse } from "@/types";

const API_BASE_URL = "https://avgtech-java-gs.onrender.com";

/* -----------------------------------------------------
   Função auxiliar principal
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
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      throw new Error(data?.message || data?.error || `Erro ${response.status}`);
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
   AUTENTICAÇÃO
------------------------------------------------------ */
export const authApi = {
  cadastrar: (user: any) =>
    fetchApi("/autenticacao/cadastrar", {
      method: "POST",
      body: JSON.stringify(user),
    }),

  login: (credentials: { email: string; senha: string }) =>
    fetchApi("/autenticacao/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),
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
    const filteredUser = Object.fromEntries(
      Object.entries(user).filter(([_, v]) => v !== "" && v !== undefined && v !== null)
    ) as Partial<User>;

    return fetchApi<User>("/usuario", {
      method: "PUT",
      body: JSON.stringify(filteredUser),
    });
  },

  deletar: (id: number) =>
    fetchApi(`/usuario/${id}`, { method: "DELETE" }),
};

/* -----------------------------------------------------
   CURSOS — TOTALMENTE REFEITO
   Com compatibilização automática entre API real e front
   Fallback para dados mock quando API falha
------------------------------------------------------ */
export const coursesApi = {
  listar: async () => {
    try {
      const resp = await fetch(`${API_BASE_URL}/curso/listar`);
      if (!resp.ok) throw new Error("Erro ao buscar cursos");

      const data = await resp.json();

      // Adaptar backend → frontend
      const adaptado: Course[] = data.map((curso: any) => ({
        idCurso: curso.idCurso,
        nomeCurso: curso.nome || "Curso sem nome",
        descricao: curso.descricao || "Sem descrição",
        categoria: "Tecnologia", // Default category since API doesn't provide it
        duracao: undefined, // Duration not available in API
        nivel: "Iniciante", // Default level
        preco: undefined, // Price not available in API
        instrutor: "Professor Especialista", // Default instructor name
        thumbnail: `https://via.placeholder.com/600x400/1e40af/ffffff?text=${encodeURIComponent(
          curso.nome || "Curso"
        )}`,
        urlVideo: curso.urlVideo,
        dataCriacao: curso.dataCriacao,
      }));

      return { success: true, data: adaptado };
    } catch (error) {
      // Fallback para dados mock quando a API falha
      console.warn("API de cursos não disponível, usando dados mock:", error);
      try {
        // Import dinâmico para evitar dependências circulares
        const { mockCourses } = await import("@/services/mockCourses");
        return { success: true, data: mockCourses };
      } catch (mockError) {
        console.error("Erro ao carregar dados mock:", mockError);
        return { success: false, data: [] };
      }
    }
  },

  buscarPorId: async (id: number) => {
    try {
      const resp = await fetch(`${API_BASE_URL}/curso/id/${id}`);
      if (!resp.ok) throw new Error("Erro ao buscar curso");

      const curso = await resp.json();

      const adaptado: Course = {
        idCurso: curso.idCurso,
        nomeCurso: curso.nome || "Curso sem nome",
        descricao: curso.descricao || "Sem descrição",
        categoria: "Tecnologia", // Default category since API doesn't provide it
        duracao: undefined, // Duration not available in API
        nivel: "Iniciante", // Default level
        preco: undefined, // Price not available in API
        instrutor: "Professor Especialista", // Default instructor name
        thumbnail: `https://via.placeholder.com/600x400/1e40af/ffffff?text=${encodeURIComponent(
          curso.nome || "Curso"
        )}`,
        urlVideo: curso.urlVideo,
        dataCriacao: curso.dataCriacao,
      };

      return { success: true, data: adaptado };
    } catch (err) {
      return {
        success: false,
        data: {} as Course,
        error: "Erro ao buscar curso",
      };
    }
  },

  cadastrar: (curso: Omit<Course, "idCurso">) =>
    fetchApi("/curso/cadastrar", {
      method: "POST",
      body: JSON.stringify(curso),
    }),

  atualizar: (curso: Partial<Course>) =>
    fetchApi("/curso/atualizar", {
      method: "PUT",
      body: JSON.stringify(curso),
    }),

  deletar: (id: number) =>
    fetchApi(`/curso/deletar/${id}`, { method: "DELETE" }),
};

/* -----------------------------------------------------
   MATRÍCULAS
------------------------------------------------------ */
export const matriculaApi = {
  matricular: (idUsuario: number, idCurso: number) =>
    fetchApi(`/matricula/usuario/${idUsuario}/curso/${idCurso}`, {
      method: "POST",
    }),

  remover: (idUsuario: number, idCurso: number) =>
    fetchApi(`/matricula/usuario/${idUsuario}/curso/${idCurso}`, {
      method: "DELETE",
    }),

  cursosDoUsuario: (idUsuario: number) =>
    fetchApi(`/matricula/usuario/${idUsuario}/cursos`),

  usuariosDoCurso: (idCurso: number) =>
    fetchApi(`/matricula/curso/${idCurso}/usuarios`),

  listar: () => fetchApi("/matricula"),
};
