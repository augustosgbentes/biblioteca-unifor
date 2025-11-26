import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  cover_url: string | null;
  description: string | null;
  available: boolean;
}

interface BookCardProps {
  book: Book;
}

export const BookCard = ({ book }: BookCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-book-hover transition-shadow group">
      <div className="aspect-[3/4] overflow-hidden bg-muted">
        {book.cover_url ? (
          <img
            src={book.cover_url}
            alt={`Capa do livro ${book.title}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-warm">
            <span className="text-primary-foreground text-4xl font-bold">
              {book.title.charAt(0)}
            </span>
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg line-clamp-1 mb-1">{book.title}</h3>
        <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
        <p className="text-xs text-muted-foreground">{book.genre}</p>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <div className="flex items-center gap-1 text-sm">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span className="text-muted-foreground">4.5</span>
        </div>
        <Link to={`/book/${book.id}`}>
          <Button size="sm" disabled={!book.available}>
            {book.available ? "Ver Detalhes" : "Indisponível"}
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};
