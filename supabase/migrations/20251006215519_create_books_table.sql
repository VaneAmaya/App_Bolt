/*
  # Create books table

  ## Overview
  This migration creates a books management system with a single table to store book information.

  ## New Tables
  
  ### `books`
  - `id` (uuid, primary key) - Unique identifier for each book
  - `title` (text, required) - Book title
  - `author` (text, required) - Book author name
  - `description` (text, optional) - Book description or synopsis
  - `isbn` (text, optional) - ISBN number
  - `published_year` (integer, optional) - Year the book was published
  - `cover_url` (text, optional) - URL to book cover image
  - `rating` (integer, optional, default 0) - Book rating (0-5)
  - `created_at` (timestamptz) - Timestamp when the record was created
  - `updated_at` (timestamptz) - Timestamp when the record was last updated

  ## Security
  
  ### Row Level Security (RLS)
  - RLS is enabled on the `books` table
  - Public read access: Anyone can view books
  - Public write access: Anyone can add, update, or delete books (for demo purposes)
  
  ### Notes
  - This is a simple demo setup with public access
  - In production, you would restrict write access to authenticated users
  - Policies can be updated later for more granular access control
*/

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  author text NOT NULL,
  description text,
  isbn text,
  published_year integer,
  cover_url text,
  rating integer DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE books ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (demo purposes)
CREATE POLICY "Anyone can view books"
  ON books FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert books"
  ON books FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update books"
  ON books FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete books"
  ON books FOR DELETE
  USING (true);

-- Create index on title for faster searches
CREATE INDEX IF NOT EXISTS idx_books_title ON books(title);

-- Create index on author for faster searches
CREATE INDEX IF NOT EXISTS idx_books_author ON books(author);