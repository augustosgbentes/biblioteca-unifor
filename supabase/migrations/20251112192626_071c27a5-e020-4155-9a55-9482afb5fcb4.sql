-- Create books table
CREATE TABLE public.books (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  genre TEXT NOT NULL,
  description TEXT,
  cover_url TEXT,
  available BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;

-- Create policy for viewing books (everyone can view)
CREATE POLICY "Anyone can view books" 
ON public.books 
FOR SELECT 
USING (true);

-- Create rentals table
CREATE TABLE public.rentals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  book_id UUID NOT NULL REFERENCES public.books(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rented_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  returned_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(book_id, user_id, rented_at)
);

-- Enable Row Level Security
ALTER TABLE public.rentals ENABLE ROW LEVEL SECURITY;

-- Create policies for rentals
CREATE POLICY "Users can view their own rentals" 
ON public.rentals 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own rentals" 
ON public.rentals 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own rentals" 
ON public.rentals 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create reviews table
CREATE TABLE public.reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  book_id UUID NOT NULL REFERENCES public.books(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(book_id, user_id)
);

-- Enable Row Level Security
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

-- Create policies for reviews
CREATE POLICY "Anyone can view reviews" 
ON public.reviews 
FOR SELECT 
USING (true);

CREATE POLICY "Users can create their own reviews" 
ON public.reviews 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own reviews" 
ON public.reviews 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own reviews" 
ON public.reviews 
FOR DELETE 
USING (auth.uid() = user_id);

-- Insert some sample books
INSERT INTO public.books (title, author, genre, description, available) VALUES
('1984', 'George Orwell', 'Ficção Distópica', 'Um romance sobre um regime totalitário que controla todos os aspectos da vida.', true),
('O Senhor dos Anéis', 'J.R.R. Tolkien', 'Fantasia', 'Uma épica jornada pela Terra Média para destruir o Um Anel.', true),
('Dom Casmurro', 'Machado de Assis', 'Romance', 'A história de Bentinho e Capitu, um clássico da literatura brasileira.', true),
('Harry Potter e a Pedra Filosofal', 'J.K. Rowling', 'Fantasia', 'O início da jornada mágica de Harry Potter.', true),
('O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 'Fábula', 'Uma história sobre amor, amizade e a natureza humana.', true),
('Cem Anos de Solidão', 'Gabriel García Márquez', 'Realismo Mágico', 'A saga da família Buendía em Macondo.', true);