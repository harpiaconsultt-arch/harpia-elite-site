import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/sections/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex min-h-[60vh] items-center justify-center bg-muted pt-24 scroll-mt-24 outline-none">
        <div className="text-center px-6">
          <h1 className="mb-4 text-4xl lg:text-6xl font-bold text-navy">404</h1>
          <p className="mb-8 text-xl text-muted-foreground">Oops! Página não encontrada</p>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-navy px-6 py-3 text-sm font-medium text-white shadow transition-colors hover:bg-navy/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            Voltar para o Início
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
