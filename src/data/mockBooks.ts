export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  course: string;
  cover_url: string;
  description: string;
  copies_available: number;
  total_copies: number;
  isbn: string;
  publisher: string;
  year: number;
  language: string;
  avgRating?: number;
  reviews?: Review[];
}

export interface Review {
  id: string;
  book_id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
  user_email?: string;
}

export interface Rental {
  id: string;
  book_id: string;
  user_id: string;
  rental_date: string;
  return_date: string | null;
  status: 'active' | 'returned' | 'overdue';
  book?: Book;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'user' | 'admin';
}

// Dados mockados de livros
export const mockBooks: Book[] = [
  {
    id: "1",
    title: "Clean Code: A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    genre: "Ficção Científica",
    course: "Ciência da Computação",
    cover_url: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400",
    description: "Um guia essencial sobre como escrever código limpo e manutenível. Este livro ensina os princípios fundamentais de boas práticas de programação.",
    copies_available: 3,
    total_copies: 5,
    isbn: "978-0132350884",
    publisher: "Prentice Hall",
    year: 2008,
    language: "Inglês",
  },
  {
    id: "2",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    genre: "Ficção Científica",
    course: "Ciência da Computação",
    cover_url: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400",
    description: "O livro definitivo sobre algoritmos, cobrindo desde conceitos básicos até técnicas avançadas de design e análise de algoritmos.",
    copies_available: 2,
    total_copies: 4,
    isbn: "978-0262033848",
    publisher: "MIT Press",
    year: 2009,
    language: "Inglês",
  },
  {
    id: "3",
    title: "Design Patterns: Elements of Reusable Object-Oriented Software",
    author: "Erich Gamma",
    genre: "Ficção Científica",
    course: "Ciência da Computação",
    cover_url: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=400",
    description: "Os padrões de design fundamentais que todo desenvolvedor deve conhecer para criar software orientado a objetos reutilizável.",
    copies_available: 4,
    total_copies: 6,
    isbn: "978-0201633610",
    publisher: "Addison-Wesley",
    year: 1994,
    language: "Inglês",
  },
  {
    id: "4",
    title: "Estrutura de Dados e Algoritmos em Java",
    author: "Michael T. Goodrich",
    genre: "Ficção Científica",
    course: "Ciência da Computação",
    cover_url: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400",
    description: "Um guia completo sobre estruturas de dados e algoritmos implementados em Java, com exemplos práticos e exercícios.",
    copies_available: 5,
    total_copies: 7,
    isbn: "978-8582604687",
    publisher: "Bookman",
    year: 2013,
    language: "Português",
  },
  {
    id: "5",
    title: "O Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasia",
    course: "Administração",
    cover_url: "https://images.unsplash.com/photo-1621351183012-e2f9972dd9bf?w=400",
    description: "A história de Bilbo Bolseiro e sua jornada inesperada com magos e anões em busca de um tesouro guardado por um dragão.",
    copies_available: 6,
    total_copies: 8,
    isbn: "978-8595084742",
    publisher: "HarperCollins",
    year: 1937,
    language: "Português",
  },
  {
    id: "6",
    title: "1984",
    author: "George Orwell",
    genre: "Ficção",
    course: "Direito",
    cover_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400",
    description: "Um clássico distópico sobre vigilância totalitária e controle governamental em uma sociedade futurista.",
    copies_available: 4,
    total_copies: 6,
    isbn: "978-8535914849",
    publisher: "Companhia das Letras",
    year: 1949,
    language: "Português",
  },
  {
    id: "7",
    title: "Fundamentos de Anatomia Humana",
    author: "Kenneth S. Saladin",
    genre: "Clássico",
    course: "Medicina",
    cover_url: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400",
    description: "Um texto abrangente sobre anatomia humana com ilustrações detalhadas e explicações claras.",
    copies_available: 3,
    total_copies: 5,
    isbn: "978-8580555868",
    publisher: "McGraw-Hill",
    year: 2016,
    language: "Português",
  },
  {
    id: "8",
    title: "Manual de Direito Civil",
    author: "Pablo Stolze Gagliano",
    genre: "Clássico",
    course: "Direito",
    cover_url: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=400",
    description: "Um manual completo sobre Direito Civil brasileiro, cobrindo todos os aspectos essenciais da disciplina.",
    copies_available: 5,
    total_copies: 7,
    isbn: "978-8553609857",
    publisher: "Saraiva",
    year: 2020,
    language: "Português",
  },
  {
    id: "9",
    title: "Princípios de Administração",
    author: "Henry Mintzberg",
    genre: "Ficção",
    course: "Administração",
    cover_url: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=400",
    description: "Uma análise profunda dos princípios fundamentais da administração moderna e suas aplicações práticas.",
    copies_available: 4,
    total_copies: 6,
    isbn: "978-8582604229",
    publisher: "Bookman",
    year: 2010,
    language: "Português",
  },
  {
    id: "10",
    title: "Psicologia do Desenvolvimento",
    author: "Bee Helen",
    genre: "Romance",
    course: "Psicologia",
    cover_url: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400",
    description: "Um estudo abrangente do desenvolvimento humano desde a infância até a idade adulta.",
    copies_available: 3,
    total_copies: 5,
    isbn: "978-8536327433",
    publisher: "Artmed",
    year: 2011,
    language: "Português",
  },
];

// Reviews mockadas
export const mockReviews: Review[] = [
  {
    id: "r1",
    book_id: "1",
    user_id: "user1",
    rating: 5,
    comment: "Excelente livro! Mudou completamente minha forma de programar.",
    created_at: "2024-11-01T10:00:00Z",
    user_email: "usuario1@unifor.br",
  },
  {
    id: "r2",
    book_id: "1",
    user_id: "user2",
    rating: 4,
    comment: "Muito bom, mas alguns conceitos são um pouco avançados.",
    created_at: "2024-11-05T14:30:00Z",
    user_email: "usuario2@unifor.br",
  },
  {
    id: "r3",
    book_id: "2",
    user_id: "user1",
    rating: 5,
    comment: "O melhor livro sobre algoritmos que já li!",
    created_at: "2024-10-20T09:15:00Z",
    user_email: "usuario1@unifor.br",
  },
  {
    id: "r4",
    book_id: "5",
    user_id: "user3",
    rating: 5,
    comment: "Uma aventura incrível! Tolkien é um gênio.",
    created_at: "2024-11-10T16:45:00Z",
    user_email: "usuario3@unifor.br",
  },
  {
    id: "r5",
    book_id: "6",
    user_id: "user2",
    rating: 5,
    comment: "Assustadoramente relevante nos dias de hoje.",
    created_at: "2024-11-12T11:20:00Z",
    user_email: "usuario2@unifor.br",
  },
];

// Aluguéis mockados
export const mockRentals: Rental[] = [
  {
    id: "rent1",
    book_id: "1",
    user_id: "user1",
    rental_date: "2024-11-15T10:00:00Z",
    return_date: null,
    status: "active",
  },
  {
    id: "rent2",
    book_id: "5",
    user_id: "user1",
    rental_date: "2024-11-10T14:30:00Z",
    return_date: null,
    status: "active",
  },
  {
    id: "rent3",
    book_id: "2",
    user_id: "user2",
    rental_date: "2024-10-20T09:00:00Z",
    return_date: "2024-11-05T15:00:00Z",
    status: "returned",
  },
];

// Usuário mockado (usuário logado)
export const mockUser: User = {
  id: "user1",
  email: "usuario@unifor.br",
  name: "Usuário Demo",
  role: "user",
};

// Função para obter livros com avaliações calculadas
export const getBooksWithRatings = (): Book[] => {
  return mockBooks.map(book => {
    const bookReviews = mockReviews.filter(r => r.book_id === book.id);
    const avgRating = bookReviews.length > 0
      ? bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length
      : 0;
    return { ...book, avgRating, reviews: bookReviews };
  });
};

// Função para obter um livro por ID
export const getBookById = (id: string): Book | undefined => {
  const book = mockBooks.find(b => b.id === id);
  if (!book) return undefined;
  
  const bookReviews = mockReviews.filter(r => r.book_id === id);
  const avgRating = bookReviews.length > 0
    ? bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length
    : 0;
  
  return { ...book, avgRating, reviews: bookReviews };
};

// Função para obter aluguéis de um usuário
export const getUserRentals = (userId: string): Rental[] => {
  return mockRentals
    .filter(r => r.user_id === userId)
    .map(rental => ({
      ...rental,
      book: mockBooks.find(b => b.id === rental.book_id),
    }));
};

// Função para obter reviews de um livro
export const getBookReviews = (bookId: string): Review[] => {
  return mockReviews.filter(r => r.book_id === bookId);
};
