import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content" tabIndex={-1} className="scroll-mt-24 outline-none">
        <div className="flex min-h-[70vh] items-center justify-center bg-muted/30">
          <div className="text-center">
            <h1 className="mb-4 text-6xl font-bold text-navy">404</h1>
            <p className="mb-8 text-xl text-muted-foreground">Ops! Página não encontrada</p>
            <a href="/" className="px-6 py-3 bg-navy text-white rounded-md hover:bg-navy/90 transition-colors">
              Voltar para o Início
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
