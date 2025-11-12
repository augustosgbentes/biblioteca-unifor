import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const MyBooks = () => {
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) {
        navigate("/auth");
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const { data: rentals, isLoading } = useQuery({
    queryKey: ["my-rentals", session?.user?.id],
    queryFn: async () => {
      if (!session?.user?.id) return [];

      const { data, error } = await supabase
        .from("rentals")
        .select("*, books(*)")
        .eq("user_id", session.user.id)
        .order("rented_at", { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!session?.user?.id,
  });

  const returnMutation = useMutation({
    mutationFn: async (rentalId: string) => {
      const { error } = await supabase
        .from("rentals")
        .update({ returned_at: new Date().toISOString() })
        .eq("id", rentalId);

      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Livro devolvido com sucesso!");
      queryClient.invalidateQueries({ queryKey: ["my-rentals"] });
    },
    onError: () => {
      toast.error("Erro ao devolver livro. Tente novamente.");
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

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Meus Livros Alugados</h1>

        {rentals && rentals.length > 0 ? (
          <div className="grid gap-6">
            {rentals.map((rental) => (
              <Card key={rental.id} className="shadow-book">
                <CardContent className="p-6">
                  <div className="flex gap-6 items-start">
                    <div className="w-24 h-32 flex-shrink-0 rounded overflow-hidden bg-muted">
                      {rental.books?.cover_url ? (
                        <img
                          src={rental.books.cover_url}
                          alt={rental.books.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-warm">
                          <span className="text-primary-foreground text-2xl font-bold">
                            {rental.books?.title.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-1">{rental.books?.title}</h3>
                      <p className="text-muted-foreground mb-2">{rental.books?.author}</p>
                      <p className="text-sm text-muted-foreground">
                        Alugado em: {new Date(rental.rented_at).toLocaleDateString("pt-BR")}
                      </p>
                      {rental.returned_at && (
                        <p className="text-sm text-muted-foreground">
                          Devolvido em: {new Date(rental.returned_at).toLocaleDateString("pt-BR")}
                        </p>
                      )}
                    </div>

                    {!rental.returned_at && (
                      <Button
                        variant="outline"
                        onClick={() => returnMutation.mutate(rental.id)}
                        disabled={returnMutation.isPending}
                      >
                        Devolver
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Você ainda não alugou nenhum livro.</p>
            <Button onClick={() => navigate("/catalog")}>Explorar Catálogo</Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyBooks;
