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
      <main id="main-content" tabIndex={-1} className="flex min-h-[calc(100vh-200px)] items-center justify-center bg-off-white scroll-mt-24 outline-none pt-24">
        <div className="text-center">
          <h1 className="mb-4 text-6xl font-bold text-navy font-display">404</h1>
          <p className="mb-8 text-xl text-silver-dark font-medium">Ops! Página não encontrada</p>
          <Link to="/" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-navy hover:bg-navy-light transition-colors duration-300">
            Voltar para o Início
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
