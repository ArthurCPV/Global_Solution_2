// src/components/Navbar.tsx
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const links = [
    { name: "Início", to: "/" },
    { name: "Cursos", to: "/cursos" },
    { name: "Sobre", to: "/sobre" },
    { name: "Integrantes", to: "/integrantes" },
    { name: "FAQ", to: "/faq" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-md">
      <nav className="container mx-auto px-6 py-5 flex items-center justify-between">
        <Link className="text-3xl font-extrabold text-primary hover:text-primary/80 transition-colors" to="/">
          TechSkills
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className={`relative px-3 py-2 text-base font-semibold transform transition-all duration-300 hover:scale-110 hover:shadow-lg ${
                  isActive(l.to)
                    ? "text-primary after:scale-x-100 after:origin-left"
                    : "text-foreground hover:text-primary after:scale-x-0 hover:after:scale-x-100 after:origin-right"
                } after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-primary after:rounded-full after:transition-transform after:duration-300`}
              >
                {l.name}
              </Link>
            </li>
          ))}

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-3 rounded-full bg-accent hover:bg-accent/80 hover:shadow-lg transition-all duration-300"
            aria-label="Alternar tema"
          >
            {theme === "light" ? (
              <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-foreground" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-3 rounded-full hover:bg-accent/50 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? (
            <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 py-6 border-t border-border/50 bg-background/95 backdrop-blur-md shadow-lg animate-in slide-in-from-top duration-300">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className={`block py-3 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-md ${
                isActive(l.to) ? "text-primary" : "text-foreground hover:text-primary"
              }`}
            >
              {l.name}
            </Link>
          ))}

          <button
            onClick={toggleTheme}
            className="mt-6 w-full py-4 rounded-xl bg-accent hover:bg-accent/80 text-foreground font-medium transition-all duration-300 flex items-center justify-center gap-3"
          >
            {theme === "light" ? (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
                Modo Escuro
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
                </svg>
                Modo Claro
              </>
            )}
          </button>
        </div>
      )}
    </header>
  );
};
