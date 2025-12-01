import { Header } from "../components/Header";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, Search, Star, CheckCircle, Clock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import Footer from "@/components/Footer";

const Index = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Sua Biblioteca <span className="bg-gradient-warm bg-clip-text text-transparent">Virtual</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Descubra, alugue e avalie milhares de livros. Tudo em um só lugar.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Link to="/catalog">
                <Button size="lg" className="text-lg">
                  Explorar Catálogo
                </Button>
              </Link>
              {!user && (
                <Link to="/auth">
                  <Button size="lg" variant="outline" className="text-lg">
                    Criar Conta
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Search className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Busca Avançada</h3>
              <p className="text-muted-foreground">
                Encontre rapidamente o livro que você procura com nossos filtros inteligentes.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <Star className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Avaliações</h3>
              <p className="text-muted-foreground">
                Compartilhe sua opinião e ajude outros leitores a escolher o próximo livro.
              </p>
            </div>
            
            <div className="text-center space-y-4">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Fácil de Usar</h3>
              <p className="text-muted-foreground">
                Interface intuitiva para alugar e gerenciar seus livros em poucos cliques.
              </p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="container mx-auto px-4 py-16">
          <div className="bg-primary/5 rounded-lg p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">Pronto para começar?</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              {user ? "Explore nosso catálogo e encontre seu próximo livro favorito." : "Crie sua conta gratuita e comece a explorar nossa biblioteca."}
            </p>
            <Link to={user ? "/catalog" : "/auth"}>
              <Button size="lg" className="text-lg">
                {user ? "Ver Catálogo" : "Criar Conta Grátis"}
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
