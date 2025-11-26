import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState, useMemo } from "react";
import { Session } from "@supabase/supabase-js";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AlertCircle, Search } from "lucide-react";
import { differenceInDays } from "date-fns";
import Footer from "@/components/Footer";

const MyBooks = () => {
  const [session, setSession] = useState<Session | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "expiring" | "returned">("all");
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
        .in("status", ["pending", "active", "returned", "rejected"])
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

  const filteredRentals = useMemo(() => {
    if (!rentals) return { pending: [], active: [], returned: [] };

    const now = new Date();
    const filtered = rentals.filter((rental) => {
      const matchesSearch = rental.books?.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           rental.books?.author.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchesSearch) return false;

      const isReturned = !!rental.returned_at || rental.status === "rejected";
      const isPending = rental.status === "pending";
      const daysRented = differenceInDays(now, new Date(rental.rented_at));
      const daysUntilDue = 14 - daysRented;
      const isExpiring = !isReturned && !isPending && daysUntilDue <= 3 && daysUntilDue >= 0;

      if (filterStatus === "active") return rental.status === "active";
      if (filterStatus === "returned") return isReturned;
      if (filterStatus === "expiring") return isExpiring;
      
      return true;
    });

    const pending = filtered.filter((rental) => rental.status === "pending");
    const active = filtered.filter((rental) => rental.status === "active" && !rental.returned_at);
    const returned = filtered.filter((rental) => !!rental.returned_at || rental.status === "rejected");

    return { pending, active, returned };
  }, [rentals, searchQuery, filterStatus]);

  const getRentalStatus = (rental: any) => {
    if (rental.returned_at) return null;
    
    const now = new Date();
    const daysRented = differenceInDays(now, new Date(rental.rented_at));
    const daysUntilDue = 14 - daysRented;
    
    if (daysUntilDue < 0) {
      return { type: "overdue", days: Math.abs(daysUntilDue) };
    } else if (daysUntilDue <= 3) {
      return { type: "expiring", days: daysUntilDue };
    }
    
    return { type: "ok", days: daysUntilDue };
  };

  const renderRentalCard = (rental: any, showRejectedMessage = false) => {
    const status = getRentalStatus(rental);
    
    return (
      <Card key={rental.id} className="shadow-book">
        <CardContent className="p-6">
          {rental.status === "rejected" && (
            <Alert className="mb-4 border-red-500 bg-red-50 dark:bg-red-950/30">
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-500" />
              <AlertDescription className="text-red-800 dark:text-red-300">
                Aluguel reprovado pelo administrador.
              </AlertDescription>
            </Alert>
          )}
          
          {status && status.type === "expiring" && (
            <Alert className="mb-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-950/30">
              <AlertCircle className="h-4 w-4 text-yellow-600 dark:text-yellow-500" />
              <AlertDescription className="text-yellow-800 dark:text-yellow-300">
                Atenção! Faltam {status.days} {status.days === 1 ? "dia" : "dias"} para a data de devolução.
              </AlertDescription>
            </Alert>
          )}
          
          {status && status.type === "overdue" && (
            <Alert className="mb-4 border-red-500 bg-red-50 dark:bg-red-950/30">
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-500" />
              <AlertDescription className="text-red-800 dark:text-red-300">
                Livro atrasado! Passou {status.days} {status.days === 1 ? "dia" : "dias"} do prazo de devolução.
              </AlertDescription>
            </Alert>
          )}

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
                Solicitado em: {new Date(rental.rented_at).toLocaleDateString("pt-BR")}
              </p>
              {rental.returned_at && (
                <p className="text-sm text-muted-foreground">
                  Devolvido em: {new Date(rental.returned_at).toLocaleDateString("pt-BR")}
                </p>
              )}
              {status && status.type === "ok" && (
                <p className="text-sm text-muted-foreground mt-1">
                  Prazo de devolução: {status.days} {status.days === 1 ? "dia" : "dias"}
                </p>
              )}
            </div>

            {rental.status === "active" && !rental.returned_at && (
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
    );
  };

  if (isLoading) {
  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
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
          <>
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por título ou autor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={filterStatus} onValueChange={(value: any) => setFilterStatus(value)}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Filtrar por status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  <SelectItem value="active">Ativos</SelectItem>
                  <SelectItem value="expiring">Próximo ao vencimento</SelectItem>
                  <SelectItem value="returned">Devolvidos</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filteredRentals.pending.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Aguardando Confirmação</h2>
                <div className="grid gap-6">
                  {filteredRentals.pending.map((rental) => renderRentalCard(rental))}
                </div>
              </div>
            )}

            {filteredRentals.active.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Livros Ativos</h2>
                <div className="grid gap-6">
                  {filteredRentals.active.map((rental) => renderRentalCard(rental))}
                </div>
              </div>
            )}

            {filteredRentals.returned.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Livros Devolvidos</h2>
                <div className="grid gap-6">
                  {filteredRentals.returned.map((rental) => renderRentalCard(rental, true))}
                </div>
              </div>
            )}

            {filteredRentals.pending.length === 0 && filteredRentals.active.length === 0 && filteredRentals.returned.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Nenhum livro encontrado com os filtros aplicados.</p>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">Você ainda não alugou nenhum livro.</p>
            <Button onClick={() => navigate("/catalog")}>Explorar Catálogo</Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MyBooks;
