import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Header } from "@/components/Header";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import BookForm from "@/components/admin/BookForm";
import BookList from "@/components/admin/BookList";
import ReviewList from "@/components/admin/ReviewList";
import RentalList from "@/components/admin/RentalList";
import { Loader2 } from "lucide-react";
import Footer from "@/components/Footer";

const Admin = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    checkAdminAccess();
  }, []);

  const checkAdminAccess = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    setUser(session.user);

    // Check if user has admin role
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", session.user.id)
      .eq("role", "admin")
      .maybeSingle();

    if (!roles) {
      setIsAdmin(false);
      return;
    }

    setIsAdmin(true);
  };

  if (isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Acesso Negado</CardTitle>
              <CardDescription>
                Você não tem permissão para acessar esta área.
              </CardDescription>
            </CardHeader>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl font-bold mb-8">Área Administrativa</h1>
        
        <Tabs defaultValue="books" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-3xl">
            <TabsTrigger value="books">Livros</TabsTrigger>
            <TabsTrigger value="rentals">Aluguéis</TabsTrigger>
            <TabsTrigger value="reviews">Avaliações</TabsTrigger>
          </TabsList>
          
          <TabsContent value="books" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Cadastrar Novo Livro</CardTitle>
                <CardDescription>
                  Adicione um novo livro ao catálogo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BookForm />
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Livros Cadastrados</CardTitle>
                <CardDescription>
                  Edite ou remova livros do catálogo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <BookList />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="rentals">
            <Card>
              <CardHeader>
                <CardTitle>Livros Alugados</CardTitle>
                <CardDescription>
                  Visualize todos os livros que foram alugados e seus prazos de devolução
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RentalList />
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle>Gerenciar Avaliações</CardTitle>
                <CardDescription>
                  Aprove ou remova avaliações dos livros. Apenas avaliações aprovadas serão visíveis para os usuários.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ReviewList />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
};

export default Admin;
