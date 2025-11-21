import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

interface BookFormProps {
  book?: any;
  onSuccess?: () => void;
}

const courses = [
  "Engenharia de Software",
  "Ciência da Computação",
  "Sistemas de Informação",
  "Análise e Desenvolvimento de Sistemas",
  "Engenharia da Computação",
];

const genres = [
  "Ficção",
  "Não-ficção",
  "Fantasia",
  "Romance",
  "Mistério",
  "Biografia",
  "História",
  "Ciência",
  "Tecnologia",
];

const BookForm = ({ book, onSuccess }: BookFormProps) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: book?.title || "",
    author: book?.author || "",
    genre: book?.genre || "Ficção", // Keep genre with default value
    course: book?.course || "",
    description: book?.description || "",
    cover_url: book?.cover_url || "",
    quantity: book?.quantity || 1,
    publisher: book?.publisher || "",
    publication_year: book?.publication_year || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Prepare data, removing empty publication_year
      const dataToSubmit = {
        ...formData,
        publication_year: formData.publication_year || null,
      };

      if (book) {
        // Update existing book
        const { error } = await supabase
          .from("books")
          .update(dataToSubmit)
          .eq("id", book.id);

        if (error) throw error;

        toast({
          title: "Livro atualizado!",
          description: "As informações do livro foram atualizadas com sucesso.",
        });
      } else {
        // Insert new book
        const { error } = await supabase
          .from("books")
          .insert([{ ...dataToSubmit, available: true }]);

        if (error) throw error;

        toast({
          title: "Livro cadastrado!",
          description: "O livro foi adicionado ao catálogo com sucesso.",
        });

        // Reset form
        setFormData({
          title: "",
          author: "",
          genre: "Ficção",
          course: "",
          description: "",
          cover_url: "",
          quantity: 1,
          publisher: "",
          publication_year: "",
        });
      }

      onSuccess?.();
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="title">Título *</Label>
          <Input
            id="title"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="author">Autor *</Label>
          <Input
            id="author"
            required
            value={formData.author}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="quantity">Quantidade de Exemplares *</Label>
          <Input
            id="quantity"
            type="number"
            min="1"
            required
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="course">Curso</Label>
          <Select
            value={formData.course}
            onValueChange={(value) => setFormData({ ...formData, course: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione o curso" />
            </SelectTrigger>
            <SelectContent>
              {courses.map((course) => (
                <SelectItem key={course} value={course}>
                  {course}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="publisher">Editora</Label>
          <Input
            id="publisher"
            value={formData.publisher}
            onChange={(e) => setFormData({ ...formData, publisher: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="publication_year">Ano de Publicação</Label>
          <Input
            id="publication_year"
            type="number"
            min="1000"
            max={new Date().getFullYear()}
            value={formData.publication_year || ""}
            onChange={(e) => setFormData({ ...formData, publication_year: e.target.value ? parseInt(e.target.value) : "" })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cover_url">URL da Capa</Label>
        <Input
          id="cover_url"
          value={formData.cover_url}
          onChange={(e) => setFormData({ ...formData, cover_url: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descrição</Label>
        <Textarea
          id="description"
          rows={4}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Salvando...
          </>
        ) : (
          <>{book ? "Atualizar Livro" : "Cadastrar Livro"}</>
        )}
      </Button>
    </form>
  );
};

export default BookForm;
