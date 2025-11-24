import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { mockCurrentUser } from "@/data/mockData";

const Admin = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!mockCurrentUser) {
      navigate("/auth");
    } else if (!mockCurrentUser.is_admin) {
      navigate("/");
    }
  }, [navigate]);

  if (!mockCurrentUser?.is_admin) {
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
        
        <Card>
          <CardHeader>
            <CardTitle>Painel Administrativo</CardTitle>
            <CardDescription>
              Esta é uma versão simplificada sem backend. 
              Para funcionalidades completas de admin, seria necessário implementar com um backend real.
            </CardDescription>
          </CardHeader>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default Admin;
