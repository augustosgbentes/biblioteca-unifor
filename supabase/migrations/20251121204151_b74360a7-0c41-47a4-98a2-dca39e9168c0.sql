-- Add new columns to books table
ALTER TABLE public.books 
ADD COLUMN IF NOT EXISTS quantity integer NOT NULL DEFAULT 1,
ADD COLUMN IF NOT EXISTS publisher text,
ADD COLUMN IF NOT EXISTS publication_year integer;

-- Add comment for quantity column
COMMENT ON COLUMN public.books.quantity IS 'Quantidade de exemplares disponíveis do livro';