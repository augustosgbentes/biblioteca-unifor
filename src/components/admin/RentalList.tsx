import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Loader2 } from "lucide-react";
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
      const { data, error } = await supabase
        .from("rentals")
        .select(`
          id,
          rented_at,
          returned_at,
          status,
          books:book_id (
            title
          ),
          profiles:user_id (
            name,
            enrollment
          )
        `)
        .order("rented_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const handleApproveRental = async (rentalId: string) => {
    try {
      const { error } = await supabase
        .from("rentals")
        .update({ status: "active" })
        .eq("id", rentalId);

      if (error) throw error;

      toast({
        title: "Aluguel aprovado!",
        description: "O aluguel foi confirmado com sucesso.",
      });

      queryClient.invalidateQueries({ queryKey: ["admin-rentals"] });
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleConfirmReturn = async (rentalId: string) => {
    try {
      const { error } = await supabase
        .from("rentals")
        .update({ 
          status: "returned",
          returned_at: new Date().toISOString()
        })
        .eq("id", rentalId);

      if (error) throw error;

      toast({
        title: "Devolução confirmada!",
        description: "A devolução foi confirmada com sucesso.",
      });

      queryClient.invalidateQueries({ queryKey: ["admin-rentals"] });
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    }
  };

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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Pendente</Badge>;
      case "active":
        return <Badge variant="outline" className="bg-green-100 text-green-800">Ativo</Badge>;
      case "return_pending":
        return <Badge variant="outline" className="bg-orange-100 text-orange-800">Devolução Pendente</Badge>;
      case "returned":
        return <Badge variant="outline" className="bg-gray-100 text-gray-800">Devolvido</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Livro</TableHead>
            <TableHead>Usuário</TableHead>
            <TableHead>Matrícula</TableHead>
            <TableHead>Data de Aluguel</TableHead>
            <TableHead>Prazo de Devolução</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rentals.map((rental: any) => {
            const dueDate = addDays(new Date(rental.rented_at), 14);
            
            return (
              <TableRow key={rental.id}>
                <TableCell className="font-medium">
                  {rental.books?.title || "N/A"}
                </TableCell>
                <TableCell>{rental.profiles?.name || "N/A"}</TableCell>
                <TableCell>{rental.profiles?.enrollment || "N/A"}</TableCell>
                <TableCell>
                  {format(new Date(rental.rented_at), "dd/MM/yyyy", { locale: ptBR })}
                </TableCell>
                <TableCell>
                  {format(dueDate, "dd/MM/yyyy", { locale: ptBR })}
                </TableCell>
                <TableCell>
                  {getStatusBadge(rental.status)}
                </TableCell>
                <TableCell>
                  {rental.status === "pending" && (
                    <Button 
                      size="sm" 
                      onClick={() => handleApproveRental(rental.id)}
                    >
                      Aprovar Aluguel
                    </Button>
                  )}
                  {rental.status === "return_pending" && (
                    <Button 
                      size="sm" 
                      onClick={() => handleConfirmReturn(rental.id)}
                    >
                      Confirmar Devolução
                    </Button>
                  )}
                  {(rental.status === "active" || rental.status === "returned") && (
                    <span className="text-sm text-muted-foreground">-</span>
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
