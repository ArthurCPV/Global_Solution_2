import { Hero } from "../components/Hero";
import { Features } from "../components/Features";
import { CTA } from "../components/CTA";
import { Audiences } from "../components/Audiences";
import { HowItWorks } from "../components/HowItWorks";

const Index = () => {
  return (
    <main className="pt-[69px] space-y-24">
      <Hero />
      <Features />
      <HowItWorks />
      <Audiences />
      <CTA />
    </main>
  );
};

export default Index;
// Componente duplicado - use o de src/components/home/Audiences.tsx