import { Header } from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState, useMemo } from "react";
import { BookCard } from "@/components/BookCard";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { getBooksWithRatings } from "@/data/mockBooks";

const Catalog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<string>("all");
  const [selectedGenre, setSelectedGenre] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("title");
  const [showFilters, setShowFilters] = useState(false);

  // Obter livros com avaliações
  const allBooks = useMemo(() => getBooksWithRatings(), []);

  // Filtrar e ordenar livros
  const books = useMemo(() => {
    let filtered = [...allBooks];

    // Filtro de busca
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        book =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.genre.toLowerCase().includes(query)
      );
    }

    // Filtro de curso
    if (selectedCourse !== "all") {
      filtered = filtered.filter(book => book.course === selectedCourse);
    }

    // Filtro de gênero
    if (selectedGenre !== "all") {
      filtered = filtered.filter(book => book.genre === selectedGenre);
    }

    // Ordenação
    if (sortBy === "rating") {
      filtered.sort((a, b) => (b.avgRating || 0) - (a.avgRating || 0));
    } else if (sortBy === "title") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    return filtered;
  }, [allBooks, searchQuery, selectedCourse, selectedGenre, sortBy]);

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

        {books && books.length > 0 ? (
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
