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
      <main id="main-content" tabIndex={-1} className="flex-grow flex items-center justify-center bg-off-white outline-none scroll-mt-24">
        <div className="text-center px-6">
          <h1 className="text-6xl font-display font-bold text-navy mb-4">404</h1>
          <p className="text-xl text-silver mb-8 max-w-md mx-auto">
            Desculpe, a página que você procura não existe ou foi movida.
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
