import { useQuery } from "@tanstack/react-query";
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

const RentalList = () => {
  const { data: rentals, isLoading } = useQuery({
    queryKey: ["admin-rentals"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("rentals")
        .select(`
          id,
          rented_at,
          returned_at,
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
            <TableHead>Usuário</TableHead>
            <TableHead>Matrícula</TableHead>
            <TableHead>Data de Aluguel</TableHead>
            <TableHead>Prazo de Devolução</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rentals.map((rental: any) => {
            const dueDate = addDays(new Date(rental.rented_at), 14);
            const isReturned = rental.returned_at !== null;
            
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
                  {isReturned ? (
                    <span className="text-muted-foreground">Devolvido</span>
                  ) : (
                    <span className="text-primary font-medium">Ativo</span>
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
