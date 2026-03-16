import Link from "next/link";
import { Book } from "@/lib/books";

interface BookCardProps {
  book: Book;
  purchased?: boolean;
}

export function BookCard({ book, purchased = false }: BookCardProps) {
  return (
    <Link href={`/books/${book.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        {/* Cover */}
        <div
          className={`relative h-52 bg-gradient-to-br ${book.coverGradient} flex flex-col items-center justify-center p-6`}
        >
          {purchased && (
            <div className="absolute top-3 right-3 bg-violet-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              Owned
            </div>
          )}
          <div className="text-center">
            <p className="text-white/50 text-xs uppercase tracking-widest mb-2">
              {book.genre}
            </p>
            <h3 className="text-white font-bold text-xl leading-tight text-center">
              {book.title}
            </h3>
            <p className="text-white/70 text-sm mt-2">{book.author}</p>
          </div>
          <div className="absolute bottom-4 right-4 text-4xl opacity-20 select-none">
            🪰
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
            {book.description}
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-violet-600 font-bold text-base">
                {book.price} ETH
              </p>
              <p className="text-gray-400 text-xs">≈ ${book.priceUSD}</p>
            </div>
            <div className="flex items-center gap-1 text-gray-400 text-xs">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              {book.pages} pages
            </div>
          </div>

          {purchased && (
            <Link
              href={`/books/${book.id}/read`}
              onClick={(e) => e.stopPropagation()}
              className="mt-3 block w-full text-center bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold py-2 rounded-lg transition-colors"
            >
              Read Now
            </Link>
          )}
        </div>
      </div>
    </Link>
  );
}
