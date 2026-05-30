import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-grow flex items-center justify-center bg-off-white pt-24 scroll-mt-24 outline-none">
        <div className="text-center px-6">
          <h1 className="mb-4 text-6xl lg:text-8xl font-bold text-navy">404</h1>
          <h2 className="mb-6 text-2xl lg:text-3xl font-semibold text-card-foreground">Página não encontrada</h2>
          <p className="mb-8 text-lg text-muted-foreground max-w-md mx-auto">
            Desculpe, a página que você está procurando não existe ou foi movida.
          </p>
          <Button asChild variant="hero">
            <Link to="/">
              Voltar para o Início
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
