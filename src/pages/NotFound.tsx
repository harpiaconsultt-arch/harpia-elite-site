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
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 flex items-center justify-center pt-32 pb-12 bg-off-white scroll-mt-24 outline-none">
        <div className="text-center container mx-auto px-6">
          <h1 className="mb-4 text-7xl font-bold text-navy">404</h1>
          <p className="mb-8 text-2xl text-muted-foreground">Oops! Página não encontrada</p>
          <Button asChild variant="premium">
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
