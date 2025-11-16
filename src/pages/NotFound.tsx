import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <main className="pt-32 text-center space-y-6">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="text-lg text-muted-foreground">Página não encontrada.</p>

      <Button>
        <Link to="/">Voltar ao início</Link>
      </Button>

    </main>
  );
};

export default NotFound;
