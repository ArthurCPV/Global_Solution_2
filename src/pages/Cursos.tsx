// src/pages/Cursos.tsx
import { Link } from "react-router-dom";
import { mockCourses } from "@/services/mockCourses";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const categorias = ["Todos", "Tecnologia", "Design", "Fotografia", "Marcenaria", "Eletrônica"];

const Cursos = () => {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [busca, setBusca] = useState("");

  const cursosFiltrados = mockCourses
    .filter(c => categoriaSelecionada === "Todos" || c.category === categoriaSelecionada)
    .filter(c => 
      c.title.toLowerCase().includes(busca.toLowerCase()) ||
      c.description.toLowerCase().includes(busca.toLowerCase())
    );

  return (
    <main className="pt-24 pb-16 min-h-screen">
      <section className="bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mb-6">
            Todos os Cursos
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Escolha entre dezenas de cursos práticos e transforme suas habilidades técnicas.
          </p>
        </div>
      </section>

      {/* Barra de Busca */}
      <div className="container mx-auto px-6 -mt-8 mb-8">
        <div className="max-w-2xl mx-auto">
          <Input
            type="search"
            placeholder="Buscar cursos por nome, categoria ou descrição..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="h-14 text-lg"
          />
        </div>
      </div>

      {/* Filtro de Categorias */}
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categorias.map((cat) => (
            <Badge
              key={cat}
              variant={categoriaSelecionada === cat ? "default" : "outline"}
              className="px-6 py-3 text-sm font-medium cursor-pointer hover:scale-105 transition-all"
              onClick={() => setCategoriaSelecionada(cat)}
            >
              {cat}
            </Badge>
          ))}
        </div>
      </div>

      {/* Grid de Cursos */}
      <div className="container mx-auto px-6">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {cursosFiltrados.map((curso) => (
            <Link
              to={`/cursos/${curso.id}`}
              key={curso.id}
              className="group block relative overflow-hidden rounded-2xl bg-card border border-border/50 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
            >
              {/* Thumbnail com overlay */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={curso.thumbnail}
                  alt={curso.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Badge de nível */}
                <Badge 
                  variant="secondary"
                  className={`absolute top-4 right-4 backdrop-blur-sm ${
                    curso.level === "Iniciante" ? "bg-green-500/20 text-green-300" :
                    curso.level === "Intermediário" ? "bg-yellow-500/20 text-yellow-300" :
                    "bg-red-500/20 text-red-300"
                  }`}
                >
                  {curso.level}
                </Badge>
              </div>

              <div className="p-6 space-y-4">
                <h2 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {curso.title}
                </h2>
                <p className="text-muted-foreground line-clamp-2">{curso.description}</p>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span className="flex items-center gap-1">
                      ⏱️ {curso.duration}h
                    </span>
                    <Badge variant="outline" className="text-primary border-primary/50">
                      {curso.category}
                    </Badge>
                  </div>
                  <span className="text-primary font-bold group-hover:translate-x-2 transition-transform">
                    Ver curso →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {cursosFiltrados.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground">Nenhum curso encontrado nesta categoria.</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Cursos;
