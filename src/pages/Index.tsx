import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, Search, Star, CheckCircle, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";
import Footer from "@/components/Footer";
import heroMulher from "@/assets/hero-mulher-biblioteca.png";
import heroHomem from "@/assets/hero-homem-biblioteca.png";

const Index = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [heroMulher, heroHomem];

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background Slideshow */}
          <div className="absolute inset-0">
            {heroImages.map((image, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  index === currentImageIndex ? "opacity-20" : "opacity-0"
                }`}
              >
                <img
                  src={image}
                  alt={`Biblioteca ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="relative container mx-auto px-4 py-20 text-center">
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
                {!session && (
                  <Link to="/auth">
                    <Button size="lg" variant="outline" className="text-lg">
                      Criar Conta
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card p-8 rounded-lg shadow-book hover:shadow-book-hover transition-shadow">
              <div className="w-12 h-12 bg-gradient-warm rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Vasto Catálogo</h3>
              <p className="text-muted-foreground">
                Milhares de títulos para você escolher, de todos os gêneros e autores.
              </p>
            </div>

            <div className="bg-card p-8 rounded-lg shadow-book hover:shadow-book-hover transition-shadow">
              <div className="w-12 h-12 bg-gradient-warm rounded-lg flex items-center justify-center mb-4">
                <Search className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Busca Fácil</h3>
              <p className="text-muted-foreground">
                Encontre exatamente o que procura com nosso sistema de busca avançado.
              </p>
            </div>

            <div className="bg-card p-8 rounded-lg shadow-book hover:shadow-book-hover transition-shadow">
              <div className="w-12 h-12 bg-gradient-warm rounded-lg flex items-center justify-center mb-4">
                <Star className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Avaliações</h3>
              <p className="text-muted-foreground">
                Compartilhe sua opinião e descubra o que outros leitores acham.
              </p>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="bg-card py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">Sobre a Biblioteca Unifor</h2>
              
              <div className="space-y-6 mb-12">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  A Biblioteca da Universidade de Fortaleza é um espaço dedicado ao aprendizado e pesquisa, 
                  oferecendo um vasto acervo de livros, periódicos e recursos digitais.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Nossa missão é apoiar a comunidade acadêmica fornecendo acesso facilitado ao conhecimento 
                  e promovendo a cultura da leitura.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    Acervo com mais de 50.000 títulos
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    Espaço de estudo individual e em grupo
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    Equipe qualificada para atendimento
                  </p>
                </div>
              </div>

              <div className="bg-gradient-warm/10 rounded-lg p-6 border border-primary/20">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold">Horário de Funcionamento</h3>
                </div>
                <div className="space-y-2 text-muted-foreground">
                  <p><span className="font-medium text-foreground">Segunda a sexta:</span> 07:00 - 22:00</p>
                  <p><span className="font-medium text-foreground">Sábado:</span> 07:00 - 15:00</p>
                  <p><span className="font-medium text-foreground">Domingo:</span> Fechado</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
