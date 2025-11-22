import type { Course } from "@/types";

export const mockCourses: Course[] = [
  {
    idCurso: 1,
    nomeCurso: "Introdução à Programação",
    descricao: "Aprenda lógica de programação com JavaScript do zero.",
    categoria: "Tecnologia",
    duracao: 12,
    nivel: "Iniciante",
    preco: 0,
    instrutor: "João Silva",
    thumbnail: "https://via.placeholder.com/600x400/1e40af/ffffff?text=Curso+1",
  },
  {
    idCurso: 2,
    nomeCurso: "Design Gráfico Essencial",
    descricao: "Fundamentos de design para criar projetos visuais incríveis.",
    categoria: "Design",
    duracao: 20,
    nivel: "Iniciante",
    preco: 59.9,
    instrutor: "Ana Pereira",
    thumbnail: "https://via.placeholder.com/600x400/d97706/ffffff?text=Curso+2",
  },
  {
    idCurso: 3,
    nomeCurso: "Fotografia Profissional",
    descricao: "Domine técnicas de composição, iluminação e edição.",
    categoria: "Fotografia",
    duracao: 18,
    nivel: "Intermediário",
    preco: 79.9,
    instrutor: "Carlos Santos",
    thumbnail: "https://via.placeholder.com/600x400/22c55e/ffffff?text=Curso+3",
  },
];
