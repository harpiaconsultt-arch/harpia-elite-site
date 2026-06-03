import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-grow flex items-center justify-center bg-off-white outline-none scroll-mt-24 pt-24">
        <div className="text-center px-6">
          <h1 className="mb-4 text-6xl font-bold text-navy">404</h1>
          <p className="mb-8 text-xl text-muted-foreground">Desculpe, a página que você procura não foi encontrada.</p>
          <Link to="/" className="inline-flex items-center justify-center px-6 py-3 border-2 border-navy text-navy font-semibold rounded-md hover:bg-navy hover:text-white transition-colors">
            Voltar para o Início
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
