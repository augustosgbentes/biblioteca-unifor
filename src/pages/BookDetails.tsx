import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate } from "react-router-dom";
import { Star, BookOpen, Calendar, User as UserIcon, ArrowLeft, Check } from "lucide-react";
import { getBookById } from "@/data/mockBooks";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import Footer from "@/components/Footer";

const BookDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  const book = id ? getBookById(id) : undefined;

  if (!book) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex flex-col">
        <Header />
        <main className="container mx-auto px-4 py-8 flex-1">
          <div className="text-center py-12">
            <p className="text-muted-foreground">Livro não encontrado.</p>
            <Button onClick={() => navigate("/catalog")} className="mt-4">
              Voltar ao Catálogo
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleRent = () => {
    if (!user) {
      toast({
        title: "Login necessário",
        description: "Faça login para alugar livros.",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    toast({
      title: "Aluguel simulado!",
      description: `O livro "${book.title}" foi adicionado aos seus empréstimos (modo demo).`,
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Header />

      <main className="container mx-auto px-4 py-8 flex-1">
        <Button
          variant="ghost"
          onClick={() => navigate("/catalog")}
          className="mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar ao Catálogo
        </Button>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <img
              src={book.cover_url}
              alt={book.title}
              className="w-full rounded-lg shadow-lg"
            />
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Disponíveis:</span>
                <span className="font-semibold">{book.copies_available} de {book.total_copies}</span>
              </div>
              {book.copies_available > 0 ? (
                <Button className="w-full" onClick={handleRent}>
                  <BookOpen className="h-4 w-4 mr-2" />
                  Alugar Livro
                </Button>
              ) : (
                <Button className="w-full" disabled>
                  Indisponível
                </Button>
              )}
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{book.title}</h1>
              <p className="text-xl text-muted-foreground mb-4">{book.author}</p>
              
              <div className="flex items-center gap-2 mb-4">
                {book.avgRating && book.avgRating > 0 ? (
                  <>
                    <div className="flex">{renderStars(book.avgRating)}</div>
                    <span className="text-sm text-muted-foreground">
                      {book.avgRating.toFixed(1)} ({book.reviews?.length || 0} avaliações)
                    </span>
                  </>
                ) : (
                  <span className="text-sm text-muted-foreground">Sem avaliações</span>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {book.genre}
                </span>
                <span className="px-3 py-1 bg-secondary/10 text-secondary-foreground rounded-full text-sm">
                  {book.course}
                </span>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Sobre o livro</h2>
              <p className="text-muted-foreground leading-relaxed">{book.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">ISBN</p>
                <p className="font-medium">{book.isbn}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Editora</p>
                <p className="font-medium">{book.publisher}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Ano</p>
                <p className="font-medium">{book.year}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Idioma</p>
                <p className="font-medium">{book.language}</p>
              </div>
            </div>

            {book.reviews && book.reviews.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Avaliações</h2>
                <div className="space-y-4">
                  {book.reviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <UserIcon className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{review.user_email}</span>
                          </div>
                          <div className="flex">{renderStars(review.rating)}</div>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(review.created_at).toLocaleDateString('pt-BR')}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BookDetails;
