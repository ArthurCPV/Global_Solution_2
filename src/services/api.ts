import type { ApiResponse, Course, User } from '@/types';

// Configuração da API
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Função auxiliar para fazer requisições
async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options?.headers,
      },
      ...options,
    });

    let data: any = null;

    try {
      // tenta ler JSON
      data = await response.json();
    } catch {
      // caso não seja JSON (ex: 204 No Content)
      data = null;
    }

    if (!response.ok) {
      throw new Error(data?.message || "Erro na requisição");
    }

    return {
      success: true,
      data: data as T,
    };
  } catch (error) {
    return {
      success: false,
      data: {} as T,
      error: error instanceof Error ? error.message : "Erro desconhecido",
    };
  }
}


// CRUD de Cursos
export const coursesApi = {
  // GET - Listar todos os cursos
  getAll: () => fetchApi<Course[]>('/courses', { method: 'GET' }),

  // GET - Buscar curso por ID
  getById: (id: number) => fetchApi<Course>(`/courses/${id}`, { method: 'GET' }),

  // POST - Criar novo curso
  create: (course: Omit<Course, 'id'>) =>
    fetchApi<Course>('/courses', {
      method: 'POST',
      body: JSON.stringify(course),
    }),

  // PUT - Atualizar curso
  update: (id: number, course: Partial<Course>) =>
    fetchApi<Course>(`/courses/${id}`, {
      method: 'PUT',
      body: JSON.stringify(course),
    }),

  // DELETE - Remover curso
  delete: (id: number) =>
    fetchApi<void>(`/courses/${id}`, { method: 'DELETE' }),
};

// CRUD de Usuários
export const usersApi = {
  getAll: () => fetchApi<User[]>('/users', { method: 'GET' }),
  
  getById: (id: number) => fetchApi<User>(`/users/${id}`, { method: 'GET' }),
  
  create: (user: Omit<User, 'id'>) =>
    fetchApi<User>('/users', {
      method: 'POST',
      body: JSON.stringify(user),
    }),
  
  update: (id: number, user: Partial<User>) =>
    fetchApi<User>(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(user),
    }),
  
  delete: (id: number) =>
    fetchApi<void>(`/users/${id}`, { method: 'DELETE' }),
};

// Tratamento de erros
export const handleApiError = (error: string | undefined): string => {
  if (!error) return 'Ocorreu um erro inesperado';
  
  const errorMessages: { [key: string]: string } = {
    'Network request failed': 'Erro de conexão. Verifique sua internet.',
    'Failed to fetch': 'Não foi possível conectar ao servidor.',
    'Unauthorized': 'Você não tem permissão para esta ação.',
    'Not Found': 'Recurso não encontrado.',
  };

  return errorMessages[error] || error;
};
