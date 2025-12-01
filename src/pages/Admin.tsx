import { Header } from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { BookOpen, Users, Clock } from "lucide-react";
import { mockBooks, mockRentals, mockReviews } from "@/data/mockBooks";
import Footer from "@/components/Footer";

const Admin = () => {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  if (!user || !isAdmin) {
    navigate("/");
    return null;
  }

  const activeRentals = mockRentals.filter(r => r.status === "active").length;
  const totalReviews = mockReviews.length;

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Painel Administrativo</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Livros</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockBooks.length}</div>
              <p className="text-xs text-muted-foreground">
                {mockBooks.reduce((sum, b) => sum + b.copies_available, 0)} cópias disponíveis
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Aluguéis Ativos</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeRentals}</div>
              <p className="text-xs text-muted-foreground">
                {mockRentals.length} aluguéis totais
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avaliações</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalReviews}</div>
              <p className="text-xs text-muted-foreground">
                Média de {(totalReviews / mockBooks.length).toFixed(1)} por livro
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Funcionalidades Administrativas</CardTitle>
            <CardDescription>
              Nesta versão frontend-only, as funcionalidades de gerenciamento estão desabilitadas. 
              Após integrar o backend, você poderá gerenciar livros, aluguéis e usuários.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>📚 Gerenciamento de livros (adicionar, editar, remover)</p>
              <p>👥 Gerenciamento de usuários</p>
              <p>📊 Relatórios e estatísticas detalhadas</p>
              <p>⚙️ Configurações do sistema</p>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Admin;
