// Dados mockados para a aplicação

export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string;
  cover_url: string | null;
  description: string | null;
  available: boolean;
  course: string | null;
  publication_year: number | null;
  publisher: string | null;
  quantity: number;
}

export interface Review {
  id: string;
  book_id: string;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
  approved: boolean;
  user_name: string;
  avatar_url: string | null;
}

export interface Rental {
  id: string;
  book_id: string;
  user_id: string;
  rented_at: string;
  returned_at: string | null;
  status: string;
  book_title: string;
  book_author: string;
  book_cover_url: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  enrollment: string;
  course: string;
  avatar_url: string | null;
  is_admin: boolean;
}

// Livros mockados
export const mockBooks: Book[] = [
  {
    id: "1",
    title: "1984",
    author: "George Orwell",
    genre: "Ficção",
    cover_url: "/src/assets/book-1984.jpg",
    description: "Uma distopia clássica sobre totalitarismo e vigilância.",
    available: true,
    course: "Ciência da Computação",
    publication_year: 1949,
    publisher: "Secker & Warburg",
    quantity: 5,
  },
  {
    id: "2",
    title: "Dom Casmurro",
    author: "Machado de Assis",
    genre: "Clássico",
    cover_url: "/src/assets/book-domcasmurro.jpg",
    description: "Um dos maiores clássicos da literatura brasileira.",
    available: true,
    course: "Direito",
    publication_year: 1899,
    publisher: "Garnier",
    quantity: 3,
  },
  {
    id: "3",
    title: "Harry Potter e a Pedra Filosofal",
    author: "J.K. Rowling",
    genre: "Fantasia",
    cover_url: "/src/assets/book-harry.jpg",
    description: "O primeiro livro da saga mágica de Harry Potter.",
    available: true,
    course: "Administração",
    publication_year: 1997,
    publisher: "Bloomsbury",
    quantity: 8,
  },
  {
    id: "4",
    title: "O Senhor dos Anéis",
    author: "J.R.R. Tolkien",
    genre: "Fantasia",
    cover_url: "/src/assets/book-lotr.jpg",
    description: "A épica jornada pela Terra Média.",
    available: false,
    course: "Psicologia",
    publication_year: 1954,
    publisher: "Allen & Unwin",
    quantity: 0,
  },
  {
    id: "5",
    title: "O Pequeno Príncipe",
    author: "Antoine de Saint-Exupéry",
    genre: "Ficção",
    cover_url: "/src/assets/book-prince.jpg",
    description: "Uma fábula poética sobre amor e amizade.",
    available: true,
    course: "Medicina",
    publication_year: 1943,
    publisher: "Reynal & Hitchcock",
    quantity: 6,
  },
  {
    id: "6",
    title: "Cem Anos de Solidão",
    author: "Gabriel García Márquez",
    genre: "Romance",
    cover_url: "/src/assets/book-solitude.jpg",
    description: "A saga da família Buendía em Macondo.",
    available: true,
    course: "Engenharia Civil",
    publication_year: 1967,
    publisher: "Harper & Row",
    quantity: 4,
  },
];

// Avaliações mockadas
export const mockReviews: Review[] = [
  {
    id: "1",
    book_id: "1",
    user_id: "user1",
    rating: 5,
    comment: "Um livro incrível que me fez refletir sobre a sociedade moderna.",
    created_at: "2024-01-15T10:00:00Z",
    approved: true,
    user_name: "João Silva",
    avatar_url: null,
  },
  {
    id: "2",
    book_id: "1",
    user_id: "user2",
    rating: 4,
    comment: "Muito bom, mas um pouco pesado em alguns momentos.",
    created_at: "2024-01-20T14:30:00Z",
    approved: true,
    user_name: "Maria Santos",
    avatar_url: null,
  },
  {
    id: "3",
    book_id: "3",
    user_id: "user3",
    rating: 5,
    comment: "Mágico! Adorei cada página.",
    created_at: "2024-02-01T09:15:00Z",
    approved: false,
    user_name: "Pedro Costa",
    avatar_url: null,
  },
];

// Aluguéis mockados
export const mockRentals: Rental[] = [
  {
    id: "1",
    book_id: "1",
    user_id: "user1",
    rented_at: "2024-01-10T10:00:00Z",
    returned_at: null,
    status: "active",
    book_title: "1984",
    book_author: "George Orwell",
    book_cover_url: "/src/assets/book-1984.jpg",
  },
  {
    id: "2",
    book_id: "3",
    user_id: "user1",
    rented_at: "2024-01-05T10:00:00Z",
    returned_at: "2024-01-20T10:00:00Z",
    status: "returned",
    book_title: "Harry Potter e a Pedra Filosofal",
    book_author: "J.K. Rowling",
    book_cover_url: "/src/assets/book-harry.jpg",
  },
];

// Usuário mockado
export let mockCurrentUser: User | null = null;

export const setMockCurrentUser = (user: User | null) => {
  mockCurrentUser = user;
};

export const mockUsers: User[] = [
  {
    id: "user1",
    name: "João Silva",
    email: "joao@example.com",
    enrollment: "2024001",
    course: "Ciência da Computação",
    avatar_url: null,
    is_admin: false,
  },
  {
    id: "admin1",
    name: "Admin",
    email: "admin@example.com",
    enrollment: "ADMIN001",
    course: "Administração",
    avatar_url: null,
    is_admin: true,
  },
];
