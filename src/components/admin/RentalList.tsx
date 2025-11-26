import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { format, addDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

const RentalList = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: rentals, isLoading } = useQuery({
    queryKey: ["admin-rentals"],
    queryFn: async () => {
      // Buscar rentals com books
      const { data: rentalsData, error: rentalsError } = await supabase
        .from("rentals")
        .select(`
          id,
          rented_at,
          returned_at,
          status,
          user_id,
          book_id,
          books:book_id (
            title
          )
        `)
        .order("rented_at", { ascending: false });

      if (rentalsError) throw rentalsError;
      if (!rentalsData) return [];

      // Buscar profiles dos usuários
      const userIds = [...new Set(rentalsData.map(r => r.user_id))];
      const { data: profilesData, error: profilesError } = await supabase
        .from("profiles")
        .select("user_id, name, enrollment, course")
        .in("user_id", userIds);

      if (profilesError) throw profilesError;

      // Combinar os dados
      const profilesMap = new Map(profilesData?.map(p => [p.user_id, p]) || []);
      
      return rentalsData.map(rental => ({
        ...rental,
        profiles: profilesMap.get(rental.user_id) || null
      }));
    },
  });

  const approveMutation = useMutation({
    mutationFn: async (rentalId: string) => {
      const { error } = await supabase
        .from("rentals")
        .update({ status: "active" })
        .eq("id", rentalId);

      if (error) throw error;
    },
    onSuccess: () => {
      toast({
        title: "Aluguel aprovado!",
        description: "O aluguel foi aprovado com sucesso.",
      });
      queryClient.invalidateQueries({ queryKey: ["admin-rentals"] });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async (rentalId: string) => {
      const { error } = await supabase
        .from("rentals")
        .update({ status: "rejected" })
        .eq("id", rentalId);

      if (error) throw error;
    },
    onSuccess: () => {
      toast({
        title: "Aluguel rejeitado!",
        description: "O aluguel foi rejeitado.",
      });
      queryClient.invalidateQueries({ queryKey: ["admin-rentals"] });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!rentals || rentals.length === 0) {
    return (
      <p className="text-center text-muted-foreground py-8">
        Nenhum aluguel registrado.
      </p>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Livro</TableHead>
            <TableHead>Informações do Usuário</TableHead>
            <TableHead>Solicitação</TableHead>
            <TableHead>Data de Aluguel</TableHead>
            <TableHead>Prazo de Devolução</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rentals.map((rental: any) => {
            const dueDate = addDays(new Date(rental.rented_at), 14);
            const isReturned = rental.returned_at !== null;
            const isPending = rental.status === "pending";
            const isActive = rental.status === "active";
            const isRejected = rental.status === "rejected";
            
            return (
              <TableRow key={rental.id}>
                <TableCell className="font-medium">
                  {rental.books?.title || "N/A"}
                </TableCell>
                <TableCell>
                  {rental.profiles?.name || "N/A"}, {rental.profiles?.enrollment || "N/A"}, {rental.profiles?.course || "N/A"}
                </TableCell>
                <TableCell>
                  Aluguel Livro: '{rental.books?.title || "N/A"}'
                </TableCell>
                <TableCell>
                  {format(new Date(rental.rented_at), "dd/MM/yyyy", { locale: ptBR })}
                </TableCell>
                <TableCell>
                  {format(dueDate, "dd/MM/yyyy", { locale: ptBR })}
                </TableCell>
                <TableCell>
                  {isPending && (
                    <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-300">
                      Pendente
                    </Badge>
                  )}
                  {isActive && !isReturned && (
                    <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-300">
                      Ativo
                    </Badge>
                  )}
                  {isReturned && (
                    <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-300">
                      Devolvido
                    </Badge>
                  )}
                  {isRejected && (
                    <Badge variant="outline" className="bg-red-50 text-red-700 border-red-300">
                      Reprovado
                    </Badge>
                  )}
                </TableCell>
                <TableCell>
                  {isPending && (
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => approveMutation.mutate(rental.id)}
                        disabled={approveMutation.isPending || rejectMutation.isPending}
                        className="text-green-600 hover:text-green-700"
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => rejectMutation.mutate(rental.id)}
                        disabled={approveMutation.isPending || rejectMutation.isPending}
                        className="text-red-600 hover:text-red-700"
                      >
                        <XCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default RentalList;
