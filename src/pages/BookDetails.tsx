import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";
import Footer from "@/components/Footer";
import { mockBooks, mockReviews, mockCurrentUser } from "@/data/mockData";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const book = mockBooks.find((b) => b.id === id);
  const reviews = mockReviews.filter((r) => r.book_id === id && r.approved);

  const handleRent = () => {
    if (!mockCurrentUser) {
      navigate("/auth");
      return;
    }
    toast.success("Livro alugado com sucesso!");
  };

  const handleReview = () => {
    if (!mockCurrentUser) {
      navigate("/auth");
      return;
    }

    if (!rating || !comment.trim()) {
      toast.error("Por favor, preencha todos os campos da avaliação.");
      return;
    }

    toast.success("Avaliação enviada com sucesso!");
    setRating(0);
    setComment("");
  };

  if (!book) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <p className="text-center">Livro não encontrado</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-book">
              {book.cover_url ? (
                <img
                  src={book.cover_url}
                  alt={`Capa do livro ${book.title}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-warm">
                  <span className="text-primary-foreground text-6xl font-bold">
                    {book.title.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
              <p className="text-xl text-muted-foreground mb-4">{book.author}</p>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {book.genre}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-primary text-primary" />
                  <span className="font-semibold">4.5</span>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold mb-2">Sobre o livro</h2>
              <p className="text-muted-foreground leading-relaxed">
                {book.description || "Descrição não disponível."}
              </p>
            </div>
            
            <Button
              size="lg"
              onClick={handleRent}
              disabled={!book.available}
              className="w-full md:w-auto"
            >
              {book.available ? "Alugar Livro" : "Indisponível"}
            </Button>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Avaliações</h2>
          
          {mockCurrentUser && (
            <Card className="shadow-book">
              <CardContent className="pt-6 space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Sua Avaliação</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="transition-colors"
                      >
                        <Star
                          className={`h-6 w-6 ${
                            star <= rating
                              ? "fill-primary text-primary"
                              : "text-muted-foreground"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <Textarea
                    placeholder="Escreva sua opinião sobre o livro..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={4}
                    maxLength={1000}
                  />
                </div>
                
                <Button onClick={handleReview}>
                  Enviar Avaliação
                </Button>
              </CardContent>
            </Card>
          )}

          <div className="space-y-4">
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <Card key={review.id} className="shadow-book">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4 mb-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback>
                          {review.user_name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold">{review.user_name}</span>
                          <span className="text-sm text-muted-foreground">
                            {new Date(review.created_at).toLocaleDateString("pt-BR")}
                          </span>
                        </div>
                        <div className="flex mb-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating
                                  ? "fill-primary text-primary"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">
                Nenhuma avaliação ainda. Seja o primeiro a avaliar!
              </p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookDetails;
