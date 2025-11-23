import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import FloatingActionButton from "@/components/FloatingActionButton";

import Index from "@/pages/Index";
import Cursos from "@/pages/Cursos";
import CursoDetalhe from "@/pages/CursoDetalhe";
import GerenciarCursos from "@/pages/GerenciarCursos";
import GerenciarUsuarios from "@/pages/GerenciarUsuarios";
import UsuarioDetalhe from "@/pages/UsuarioDetalhe";
import Integrantes from "@/pages/Integrantes";
import Sobre from "@/pages/Sobre";
import FAQ from "@/pages/FAQ";
import NotFound from "@/pages/NotFound";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/cursos" element={<Cursos />} />
                <Route path="/cursos/:id" element={<CursoDetalhe />} />
                <Route path="/gerenciar-cursos" element={<GerenciarCursos />} />
                <Route path="/gerenciar-usuarios" element={<GerenciarUsuarios />} />
                <Route path="/integrantes" element={<Integrantes />} />
                <Route path="/usuarios/:id" element={<UsuarioDetalhe />} />
                <Route path="/sobre" element={<Sobre />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <FloatingActionButton />
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
