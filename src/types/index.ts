// Tipos básicos
export type ThemeMode = 'light' | 'dark';

export type StatusType = 'active' | 'inactive' | 'pending';

// Interfaces
export interface TeamMember {
  id: number;
  name: string;
  rm: string;
  turma: string;
  photo: string;
  github: string;
  linkedin: string;
}

export interface Course {
  idCurso: number;
  nomeCurso: string;
  descricao: string;
  categoria?: string;
  duracao?: number;
  nivel?: string;
  preco?: number;
  instrutor?: string;
  thumbnail?: string;
  urlVideo?: string;
  dataCriacao?: string;
}


export interface User {
  idUsuario: number;
  nome: string;
  email: string;
  cpf: string;
  numeroTelefone: string;
  senha?: string;
  dataCriacao?: string;
}

// Union Types
export type UserRole = 'student' | 'instructor' | 'admin';
export type CourseLevel = 'Iniciante' | 'Intermediário' | 'Avançado';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'cancelled';

// Intersection Types
export type EnrolledCourse = Course & {
  enrollmentDate: string;
  progress: number;
  status: StatusType;
};

export type InstructorProfile = User & {
  bio: string;
  specialties: string[];
  coursesCreated: number[];
};

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  totalItems: number;
}
