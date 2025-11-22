// src/pages/Integrantes.tsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { usersApi } from "@/services/api";

const membros = [
  {
    id: 1,
    name: "Arthur Cabral",
    rm: "566515",
    turma: "1TDSA",
    photo: "/img/Arthur.png",
    github: "https://github.com/ArthurCPV",
    linkedin: "https://www.linkedin.com/in/arthur-cabral2101/",
  },
  {
    id: 2,
    name: "Vitor Dalmagro",
    rm: "566052",
    turma: "1TDSA",
    photo: "/img/Vitor.jpg",
    github: "https://github.com/VitorDalmagro",
    linkedin: "https://www.linkedin.com/in/vitor-fria-dalmagro-474524379",
  },
  {
    id: 3,
    name: "Gabriel Cedraz",
    rm: "565911",
    turma: "1TDSA",
    photo: "/img/Gabriel.jpg",
    github: "https://github.com/austrolopithecus",
    linkedin: "https://www.linkedin.com/in/gabriel-cedraz-9b971a354",
  },
];

const Integrantes = () => {
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsuarios, setFilteredUsuarios] = useState<any[]>([]);

  useEffect(() => {
    loadUsuarios();
  }, []);

  useEffect(() => {
    // Filtrar usuários baseado na busca
    if (!searchTerm) {
      setFilteredUsuarios(usuarios);
    } else {
      const filtered = usuarios.filter(user =>
        user.idUsuario?.toString().includes(searchTerm) ||
        user.cpf?.includes(searchTerm) ||
        user.nome?.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsuarios(filtered);
    }
  }, [searchTerm, usuarios]);

  const loadUsuarios = async () => {
    setLoadingUsers(true);
    try {
      const response = await usersApi.listar();
      if (response.success) {
        setUsuarios(response.data);
      } else {
        // Fallback para usuários mock quando API falha - seria útil para desenvolvimento
        console.warn("API de usuários não disponível");
        setUsuarios([]);
      }
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
      setUsuarios([]);
    }
    setLoadingUsers(false);
  };

  return (
    <main className="pt-24 pb-16 min-h-screen bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
          Nossa Equipe
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {membros.map((m) => (
            <Card
              key={m.id}
              className="group relative overflow-hidden rounded-3xl p-8 shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-purple-500/30 bg-card/95 backdrop-blur-sm border border-border/50"
            >
              {/* Fundo gradient hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Avatar */}
              <div className="relative mx-auto w-40 h-40 rounded-full overflow-hidden border-4 border-primary/20 group-hover:border-primary/50 transition-all shadow-lg">
                <img
                  src={m.photo}
                  alt={m.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <h2 className="mt-6 text-2xl font-bold text-foreground group-hover:text-primary transition-colors text-center">
                {m.name}
              </h2>
              <p className="text-muted-foreground text-center mt-2">{m.rm} — {m.turma}</p>

              <div className="flex gap-4 justify-center mt-8">
                <Button
                  // asChild
                  variant="secondary"
                  className="group/button flex items-center gap-2 px-6 py-3 rounded-full hover:bg-gray-700/50 transition-all hover:scale-105"
                >
                  <a href={m.github} target="_blank" rel="noopener noreferrer">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                </Button>

                <Button
                  // asChild
                  variant="default"
                  className="group/button flex items-center gap-2 px-6 py-3 rounded-full hover:bg-blue-600/80 transition-all hover:scale-105"
                >
                  <a href={m.linkedin} target="_blank" rel="noopener noreferrer">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                    LinkedIn
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Seção Usuários */}
        <div className="mt-24">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-green-500 via-blue-500 to-purple-500">
              Usuários
            </h2>

            <Link to="/gerenciar-usuarios">
              <Button className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
                Gerenciar Usuários
              </Button>
            </Link>
          </div>

          {/* Barra de Pesquisa */}
          <div className="mb-8 max-w-md mx-auto">
            <Input
              placeholder="Buscar por ID, CPF ou nome..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="text-center"
            />
          </div>

          {loadingUsers ? (
            <div className="text-center py-20">
              <div className="text-xl">Carregando usuários...</div>
            </div>
          ) : !filteredUsuarios.length ? (
            <Card>
              <CardContent className="text-center py-20">
                <h3 className="text-xl font-semibold mb-2">
                  {searchTerm ? 'Nenhum usuário encontrado' : 'Nenhum usuário cadastrado'}
                </h3>
                <p className="text-muted-foreground">
                  {searchTerm ? 'Tente ajustar sua busca.' : 'Usuários aparecerão aqui quando se cadastrarem.'}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredUsuarios.map((usuario) => (
                <Link to={`/usuarios/${usuario.idUsuario}`} key={usuario.idUsuario}>
                  <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                    <CardContent className="p-6 text-center space-y-4">
                      {/* Avatar do Usuário */}
                      <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                        {(usuario.nome || 'U').charAt(0).toUpperCase()}
                      </div>

                      {/* Nome do Usuário */}
                      <div>
                        <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                          {usuario.nome || 'Usuário'}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          ID: {usuario.idUsuario}
                        </p>
                        {usuario.email && (
                          <p className="text-xs text-muted-foreground mt-1 truncate">
                            {usuario.email}
                          </p>
                        )}
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap justify-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          CPF: {usuario.cpf || 'Não informado'}
                        </Badge>
                      </div>

                      {/* Data de cadastro */}
                      {usuario.dataCriacao && (
                        <div className="text-xs text-muted-foreground">
                          Cadastro: {new Date(usuario.dataCriacao).toLocaleDateString('pt-BR')}
                        </div>
                      )}

                      {/* Cursos inscritos */}
                      <div className="pt-2 border-t border-border/50">
                        <p className="text-xs text-muted-foreground">Clique para ver cursos inscritos</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default Integrantes;
