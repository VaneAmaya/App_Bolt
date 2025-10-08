import { Book } from '../types/book';
import { Star, CreditCard as Edit2, Trash2 } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
}

export function BookCard({ book, onEdit, onDelete }: BookCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      {book.cover_url ? (
        <img
          src={book.cover_url}
          alt={book.title}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
          <span className="text-white text-xl font-semibold">
            {book.title.substring(0, 1)}
          </span>
        </div>
      )}

      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1">
          {book.title}
        </h3>
        <p className="text-gray-600 mb-2">{book.author}</p>

        {book.description && (
          <p className="text-gray-700 text-sm mb-3 line-clamp-2">
            {book.description}
          </p>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={
                  i < book.rating
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }
              />
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onEdit(book)}
              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              aria-label="Edit book"
            >
              <Edit2 size={18} />
            </button>
            <button
              onClick={() => onDelete(book.id)}
              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              aria-label="Delete book"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        {book.published_year && (
          <p className="text-xs text-gray-500 mt-2">
            Published: {book.published_year}
          </p>
        )}
      </div>
    </div>
  );
}
