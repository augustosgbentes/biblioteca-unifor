import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { getUserRentals } from "@/data/mockBooks";
import { Calendar, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Footer from "@/components/Footer";

const MyBooks = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();

  if (!user) {
    navigate("/auth");
    return null;
  }

  const rentals = getUserRentals(user.id);

  const handleReturn = (bookTitle: string) => {
    toast({
      title: "Devolução simulada!",
      description: `O livro "${bookTitle}" foi devolvido (modo demo).`,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Meus Livros</h1>

        {rentals.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">Você ainda não alugou nenhum livro.</p>
              <Button onClick={() => navigate("/catalog")}>Explorar Catálogo</Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {rentals.map((rental) => (
              <Card key={rental.id}>
                <CardHeader>
                  <CardTitle>{rental.book?.title || "Livro"}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col md:flex-row gap-4">
                    <img
                      src={rental.book?.cover_url}
                      alt={rental.book?.title}
                      className="w-24 h-32 object-cover rounded"
                    />
                    <div className="flex-1 space-y-2">
                      <p className="text-sm text-muted-foreground">
                        <Calendar className="inline h-4 w-4 mr-1" />
                        Alugado em: {new Date(rental.rental_date).toLocaleDateString("pt-BR")}
                      </p>
                      <p className="text-sm">Status: <span className="font-semibold capitalize">{rental.status === "active" ? "Ativo" : "Devolvido"}</span></p>
                      {rental.status === "active" && (
                        <Button
                          size="sm"
                          onClick={() => handleReturn(rental.book?.title || "Livro")}
                        >
                          Devolver Livro
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MyBooks;
