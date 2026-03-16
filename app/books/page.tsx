import { books } from "@/lib/books";
import { BookCard } from "@/components/BookCard";

const GENRES = ["All", ...Array.from(new Set(books.map((b) => b.genre)))];

export const metadata = {
  title: "Browse Books — iamafly",
  description: "All e-books available in the iamafly collection.",
};

export default function BooksPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <div className="bg-[#06060f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">
            The Collection
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            All Books
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto">
            {books.length} books written for the unlucky, the overlooked, and
            everyone who has ever felt like a fly in the wrong room.
          </p>
        </div>
      </div>

      {/* Genre pills — decorative */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {GENRES.map((genre) => (
              <span
                key={genre}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  genre === "All"
                    ? "bg-violet-600 text-white border-violet-600"
                    : "bg-white text-gray-600 border-gray-200 hover:border-violet-400 hover:text-violet-600"
                }`}
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Books grid */}
      <div className="bg-gray-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="bg-[#06060f] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-4xl mb-4">🪰</div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Connect your wallet to purchase
          </h2>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            All books are purchased with ETH. Your purchases are permanently
            linked to your wallet address — no account required.
          </p>
        </div>
      </div>
    </div>
  );
}
