import { Header } from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { BookCard } from "@/components/BookCard";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

const Catalog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<string>("all");
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("title");
  const [showFilters, setShowFilters] = useState(false);

  const { data: books, isLoading } = useQuery({
    queryKey: ["books", searchQuery, selectedCourse, selectedGenre, sortBy],
    queryFn: async () => {
      let query = supabase
        .from("books")
        .select(`
          *,
          reviews(rating)
        `);

      if (searchQuery) {
        query = query.or(`title.ilike.%${searchQuery}%,author.ilike.%${searchQuery}%,genre.ilike.%${searchQuery}%`);
      }

      if (selectedCourse !== "all") {
        query = query.eq("course", selectedCourse);
      }

      if (selectedGenre !== "all") {
        query = query.eq("genre", selectedGenre);
      }

      const { data, error } = await query;
      if (error) throw error;

      // Calculate average rating for each book
      let booksWithRating = data?.map(book => {
        const reviews = book.reviews as { rating: number }[];
        const avgRating = reviews.length > 0
          ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
          : 0;
        return { ...book, avgRating };
      }) || [];

      // Sort books
      if (sortBy === "rating") {
        booksWithRating = booksWithRating.sort((a, b) => b.avgRating - a.avgRating);
      } else if (sortBy === "title") {
        booksWithRating = booksWithRating.sort((a, b) => a.title.localeCompare(b.title));
      }

      return booksWithRating;
    },
  });

  const courses = [
    "Administração",
    "Ciência da Computação",
    "Direito",
    "Engenharia Civil",
    "Medicina",
    "Psicologia",
    "Arquitetura e Urbanismo",
    "Enfermagem",
    "Educação Física",
  ];

  const genres = [
    "Ficção",
    "Romance",
    "Mistério",
    "Fantasia",
    "Clássico",
    "Ficção Científica",
    "Terror",
    "Aventura",
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle flex flex-col">
      <Header />
      
      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="mb-8 space-y-4">
          <h1 className="text-3xl md:text-4xl font-bold">Catálogo de Livros</h1>
          
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Buscar por título, autor ou gênero..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filtros
            </Button>
          </div>

          {/* Filters - Always visible on desktop, toggleable on mobile */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-4 ${showFilters ? 'block' : 'hidden md:grid'}`}>
            <div className="space-y-2">
              <label className="text-sm font-medium">Curso</label>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os cursos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os cursos</SelectItem>
                  {courses.map((course) => (
                    <SelectItem key={course} value={course}>
                      {course}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Gênero</label>
              <Select value={selectedGenre} onValueChange={setSelectedGenre}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos os gêneros" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os gêneros</SelectItem>
                  {genres.map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Ordenar por</label>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="title">Título (A-Z)</SelectItem>
                  <SelectItem value="rating">Mais Avaliados</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Carregando livros...</p>
          </div>
        ) : books && books.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {searchQuery ? "Nenhum livro encontrado com essa busca." : "Nenhum livro disponível no momento."}
            </p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Catalog;
