import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Loader2, Star, CheckCircle } from "lucide-react";

const ReviewList = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: reviews, isLoading } = useQuery({
    queryKey: ["admin-reviews"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("reviews")
        .select(`
          *,
          books (title),
          profiles (name, email)
        `)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  const handleApprove = async (reviewId: string) => {
    try {
      const { error } = await supabase
        .from("reviews")
        .update({ approved: true })
        .eq("id", reviewId);

      if (error) throw error;

      toast({
        title: "Avaliação aprovada!",
        description: "A avaliação foi aprovada e agora está visível para todos.",
      });

      queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (reviewId: string) => {
    try {
      const { error } = await supabase
        .from("reviews")
        .delete()
        .eq("id", reviewId);

      if (error) throw error;

      toast({
        title: "Avaliação removida!",
        description: "A avaliação foi removida com sucesso.",
      });

      queryClient.invalidateQueries({ queryKey: ["admin-reviews"] });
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

  return (
    <div className="space-y-4">
      {reviews?.map((review: any) => (
        <div
          key={review.id}
          className="flex items-start justify-between p-4 border rounded-lg"
        >
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold">{review.books?.title}</h3>
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating
                        ? "fill-primary text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-2">{review.comment}</p>
            <p className="text-xs text-muted-foreground">
              Por: {review.profiles?.name} ({review.profiles?.email})
              <br />
              Em: {new Date(review.created_at).toLocaleDateString("pt-BR")}
              <br />
              Status: {review.approved ? (
                <span className="text-green-600 font-medium">Aprovada</span>
              ) : (
                <span className="text-yellow-600 font-medium">Pendente</span>
              )}
            </p>
          </div>

          <div className="flex gap-2">
            {!review.approved && (
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => handleApprove(review.id)}
                className="text-green-600 hover:text-green-700"
              >
                <CheckCircle className="h-4 w-4" />
              </Button>
            )}
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="icon">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Confirmar remoção</AlertDialogTitle>
                <AlertDialogDescription>
                  Tem certeza que deseja remover esta avaliação? Esta ação não pode ser desfeita.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={() => handleDelete(review.id)}>
                  Remover
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
