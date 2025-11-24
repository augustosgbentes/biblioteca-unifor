import { Header } from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "@/components/Footer";
import { mockCurrentUser } from "@/data/mockData";

const Profile = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!mockCurrentUser) {
      navigate("/auth");
    }
  }, [navigate]);

  if (!mockCurrentUser) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6">Meu Perfil</h1>

        <div className="space-y-6">
          {/* Avatar Section */}
          <Card className="shadow-book">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Foto de Perfil
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col items-center gap-4">
                <Avatar className="h-32 w-32">
                  <AvatarFallback className="text-3xl">
                    {mockCurrentUser.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>
            </CardContent>
          </Card>

          {/* User Info Section */}
          <Card className="shadow-book">
            <CardHeader>
              <CardTitle>Informações Pessoais</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Nome</Label>
                <Input value={mockCurrentUser.name} disabled />
              </div>
              <div>
                <Label>Email</Label>
                <Input value={mockCurrentUser.email} disabled />
              </div>
              <div>
                <Label>Matrícula</Label>
                <Input value={mockCurrentUser.enrollment} disabled />
              </div>
              <div>
                <Label>Curso</Label>
                <Input value={mockCurrentUser.course} disabled />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
