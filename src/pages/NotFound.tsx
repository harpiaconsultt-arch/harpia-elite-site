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
      <main id="main-content" tabIndex={-1} className="outline-none scroll-mt-24">
        <div className="flex min-h-screen items-center justify-center bg-off-white pt-24">
          <div className="text-center">
            <h1 className="mb-4 text-6xl font-bold text-navy animate-fade-up">404</h1>
            <p className="mb-8 text-xl text-muted-foreground animate-fade-up animation-delay-100">
              Oops! A página que você procura não foi encontrada.
            </p>
            <div className="animate-fade-up animation-delay-200">
              <a
                href="/"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-navy text-navy font-semibold rounded-md hover:bg-navy hover:text-white transition-all duration-300"
              >
                Voltar para o Início
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
