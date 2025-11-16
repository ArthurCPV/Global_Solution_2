import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/context/ThemeContext";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import Index from "@/pages/Index";
import Cursos from "@/pages/Cursos";
import CursoDetalhe from "@/pages/CursoDetalhe";
import Integrantes from "@/pages/Integrantes";
import Sobre from "@/pages/Sobre";
import FAQ from "@/pages/FAQ";
import NotFound from "@/pages/NotFound";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/cursos" element={<Cursos />} />
              <Route path="/cursos/:id" element={<CursoDetalhe />} />
              <Route path="/integrantes" element={<Integrantes />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
