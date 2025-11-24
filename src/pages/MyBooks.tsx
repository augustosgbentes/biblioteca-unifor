import { Header } from "@/components/Header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import Footer from "@/components/Footer";
import { mockCurrentUser, mockRentals } from "@/data/mockData";

const MyBooks = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!mockCurrentUser) {
      navigate("/auth");
    }
  }, [navigate]);

  const userRentals = mockRentals.filter((r) => r.user_id === mockCurrentUser?.id);
  const activeRentals = userRentals.filter((r) => !r.returned_at);
  const returnedRentals = userRentals.filter((r) => r.returned_at);

  const handleReturn = () => {
    toast.success("Livro devolvido com sucesso!");
  };

  const renderRentalCard = (rental: typeof mockRentals[0]) => (
    <Card key={rental.id} className="shadow-book">
      <CardContent className="p-6">
        <div className="flex gap-6 items-start">
          <div className="w-24 h-32 flex-shrink-0 rounded overflow-hidden bg-muted">
            {rental.book_cover_url ? (
              <img
                src={rental.book_cover_url}
                alt={rental.book_title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-warm">
                <span className="text-primary-foreground text-2xl font-bold">
                  {rental.book_title.charAt(0)}
                </span>
              </div>
            )}
          </div>

          <div className="flex-1">
            <h3 className="text-xl font-semibold mb-1">{rental.book_title}</h3>
            <p className="text-muted-foreground mb-2">{rental.book_author}</p>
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
            <Button variant="outline" onClick={handleReturn}>
              Devolver
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  if (!mockCurrentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Meus Livros Alugados</h1>

        {userRentals.length > 0 ? (
          <>
            {activeRentals.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Livros Ativos</h2>
                <div className="grid gap-6">
                  {activeRentals.map(renderRentalCard)}
                </div>
              </div>
            )}

            {returnedRentals.length > 0 && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Livros Devolvidos</h2>
                <div className="grid gap-6">
                  {returnedRentals.map(renderRentalCard)}
                </div>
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
