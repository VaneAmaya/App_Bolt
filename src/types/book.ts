export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  isbn?: string;
  published_year?: number;
  cover_url?: string;
  rating: number;
  created_at: string;
  updated_at: string;
}

export interface BookFormData {
  title: string;
  author: string;
  description?: string;
  isbn?: string;
  published_year?: number;
  cover_url?: string;
  rating: number;
}
