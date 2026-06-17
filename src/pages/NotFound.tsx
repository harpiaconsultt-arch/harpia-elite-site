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
      <main id="main-content" tabIndex={-1} className="flex-1 flex items-center justify-center pt-32 pb-12 outline-none scroll-mt-24">
        <div className="text-center px-6">
          <h1 className="mb-4 text-6xl md:text-8xl font-bold text-silver">404</h1>
          <p className="mb-8 text-xl md:text-2xl text-foreground max-w-md mx-auto">
            Oops! A página que você está procurando não foi encontrada.
          </p>
          <Button asChild variant="hero" size="lg">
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
