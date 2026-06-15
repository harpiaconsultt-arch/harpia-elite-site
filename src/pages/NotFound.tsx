import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/sections/Footer";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 flex items-center justify-center bg-off-white pt-32 pb-12 outline-none scroll-mt-24">
        <div className="text-center px-6">
          <h1 className="mb-4 text-6xl font-bold text-navy">404</h1>
          <p className="mb-8 text-xl text-silver-dark">Ops! Página não encontrada.</p>
          <Link to="/" className="inline-flex items-center justify-center h-12 px-8 rounded-md bg-navy text-foreground font-medium hover:bg-navy/90 transition-all">
            Voltar para o Início
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
