import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Session } from "@supabase/supabase-js";
import RentalConfirmDialog from "@/components/RentalConfirmDialog";
import Footer from "@/components/Footer";

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [session, setSession] = useState<Session | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [showRentalDialog, setShowRentalDialog] = useState(false);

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

  const { data: book, isLoading } = useQuery({
    queryKey: ["book", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data;
    },
  });

  const { data: reviews } = useQuery({
    queryKey: ["reviews", id, session?.user?.id],
    queryFn: async () => {
      let query = supabase
        .from("reviews")
        .select(`
          *,
          profiles:user_id (
            name,
            avatar_url
          )
        `)
        .eq("book_id", id);
      
      // Show approved reviews or user's own reviews
      if (session?.user?.id) {
        query = query.or(`approved.eq.true,user_id.eq.${session.user.id}`);
      } else {
        query = query.eq("approved", true);
      }
      
      const { data, error } = await query.order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });

  const rentMutation = useMutation({
    mutationFn: async (password: string) => {
      if (!session) {
        navigate("/auth");
        return;
      }

      // Verify password
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: session.user.email!,
        password: password,
      });

      if (signInError) {
        throw new Error("Senha incorreta");
      }

      // Check if user already has an active rental of this book
      const { data: existingRental } = await supabase
        .from("rentals")
        .select("id")
        .eq("book_id", id)
        .eq("user_id", session.user.id)
        .is("returned_at", null)
        .maybeSingle();

      if (existingRental) {
        throw new Error("Você já possui este livro alugado.");
      }

      const { error } = await supabase.from("rentals").insert({
        book_id: id,
        user_id: session.user.id,
        status: "pending",
      });

      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Solicitação de aluguel enviada para aprovação!");
      setShowRentalDialog(false);
      queryClient.invalidateQueries({ queryKey: ["book", id] });
    },
    onError: (error: any) => {
      toast.error(error.message || "Erro ao alugar livro. Tente novamente.");
    },
  });

  const reviewMutation = useMutation({
    mutationFn: async () => {
      if (!session) {
        navigate("/auth");
        return;
      }

      if (!rating || !comment.trim()) {
        toast.error("Por favor, preencha todos os campos da avaliação.");
        return;
      }

      // Check if user already reviewed this book
      const { data: existingReview } = await supabase
        .from("reviews")
        .select("id")
        .eq("book_id", id)
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (existingReview) {
        toast.error("Você já avaliou este livro.");
        return;
      }

      const { error } = await supabase.from("reviews").insert({
        book_id: id,
        user_id: session.user.id,
        rating,
        comment: comment.trim(),
        approved: false,
      });

      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Avaliação enviada para aprovação!");
      setRating(0);
      setComment("");
      queryClient.invalidateQueries({ queryKey: ["reviews", id] });
    },
    onError: (error: any) => {
      console.error("Error submitting review:", error);
      toast.error(error.message || "Erro ao enviar avaliação. Tente novamente.");
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <p className="text-center">Carregando...</p>
        </main>
      </div>
    );
  }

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
              onClick={() => {
                if (!session) {
                  navigate("/auth");
                  return;
                }
                setShowRentalDialog(true);
              }}
              disabled={!book.available}
              className="w-full md:w-auto"
            >
              {book.available ? "Alugar Livro" : "Indisponível"}
            </Button>
            
            <RentalConfirmDialog
              open={showRentalDialog}
              onOpenChange={setShowRentalDialog}
              onConfirm={(password) => rentMutation.mutateAsync(password)}
              isLoading={rentMutation.isPending}
            />
          </div>
        </div>

        {/* Reviews Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Avaliações</h2>
          
          {session && (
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
                
                <Button
                  onClick={() => reviewMutation.mutate()}
                  disabled={reviewMutation.isPending}
                >
                  {reviewMutation.isPending ? "Enviando..." : "Enviar Avaliação"}
                </Button>
              </CardContent>
            </Card>
          )}

          <div className="space-y-4">
            {reviews && reviews.length > 0 ? (
              reviews.map((review: any) => (
                <Card key={review.id} className="shadow-book">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4 mb-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={review.profiles?.avatar_url} alt={review.profiles?.name} />
                        <AvatarFallback>
                          {review.profiles?.name?.charAt(0) || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold">{review.profiles?.name || "Usuário"}</span>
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
