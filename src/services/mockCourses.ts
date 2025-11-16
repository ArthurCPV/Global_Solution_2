import type { Course } from "@/types";

export const mockCourses: Course[] = [
  {
    id: 1,
    title: "Introdução à Programação",
    description: "Aprenda lógica de programação com JavaScript do zero.",
    category: "Tecnologia",
    duration: 12,
    level: "Iniciante",
    price: 0,
    instructor: "João Silva",
    thumbnail: "https://via.placeholder.com/600x400/1e40af/ffffff?text=Curso+1",
  },
  {
    id: 2,
    title: "Design Gráfico Essencial",
    description: "Fundamentos de design para criar projetos visuais incríveis.",
    category: "Design",
    duration: 20,
    level: "Iniciante",
    price: 59.9,
    instructor: "Ana Pereira",
    thumbnail: "https://via.placeholder.com/600x400/d97706/ffffff?text=Curso+2",
  },
  {
    id: 3,
    title: "Fotografia Profissional",
    description: "Domine técnicas de composição, iluminação e edição.",
    category: "Fotografia",
    duration: 18,
    level: "Intermediário",
    price: 79.9,
    instructor: "Carlos Santos",
    thumbnail: "https://via.placeholder.com/600x400/22c55e/ffffff?text=Curso+3",
  },
];
