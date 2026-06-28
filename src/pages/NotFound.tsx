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
    <div className="min-h-screen flex flex-col bg-off-white">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 flex items-center justify-center pt-32 pb-12 outline-none">
        <div className="text-center px-6">
          <h1 className="mb-4 text-6xl font-bold text-navy">404</h1>
          <p className="mb-8 text-xl text-silver-dark font-medium">Ops! Página não encontrada</p>
          <p className="mb-8 text-muted-foreground max-w-md mx-auto">
            A página que você está procurando não existe ou foi movida.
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
