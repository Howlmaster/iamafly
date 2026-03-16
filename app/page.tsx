import Link from "next/link";
import { books, getFeaturedBooks } from "@/lib/books";
import { BookCard } from "@/components/BookCard";

export default function HomePage() {
  const featured = getFeaturedBooks();

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#06060f] min-h-screen flex items-center overflow-hidden">
        {/* Noise/grain overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
            backgroundSize: "200px 200px",
          }}
        />

        {/* Radial purple glow */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)" }}
        />

        {/* Floating flies */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden select-none">
          {[
            { top: "15%", left: "8%", size: "text-2xl", delay: "0s", duration: "7s" },
            { top: "70%", left: "5%", size: "text-lg", delay: "1s", duration: "9s" },
            { top: "30%", right: "10%", size: "text-xl", delay: "2s", duration: "6s" },
            { top: "80%", right: "8%", size: "text-3xl", delay: "0.5s", duration: "8s" },
            { top: "55%", left: "85%", size: "text-base", delay: "3s", duration: "10s" },
          ].map((fly, i) => (
            <span
              key={i}
              className="absolute opacity-20"
              style={{
                top: fly.top,
                left: (fly as { left?: string }).left,
                right: (fly as { right?: string }).right,
                fontSize: fly.size === "text-2xl" ? "1.5rem" : fly.size === "text-xl" ? "1.25rem" : fly.size === "text-lg" ? "1.125rem" : fly.size === "text-3xl" ? "1.875rem" : "1rem",
                animation: `fly-float ${fly.duration} ease-in-out infinite`,
                animationDelay: fly.delay,
              }}
            >
              🪰
            </span>
          ))}
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm px-4 py-1.5 rounded-full mb-8">
            <span>🪰</span>
            <span>Books for the ones who feel cursed</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6">
            You are not{" "}
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #8b5cf6, #a78bfa, #c4b5fd)" }}>
              alone
            </span>
            .
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10">
            Some of us walk through life with bad luck stuck to our shoes. This
            is a library for those people — stories written by flies, for flies.
            Connect your wallet. Find your story.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/books"
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-all hover:scale-105 text-base shadow-lg shadow-violet-900/40"
            >
              Browse All Books
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/library"
              className="inline-flex items-center gap-2 border border-white/20 text-gray-300 hover:text-white hover:border-white/40 font-medium px-8 py-3.5 rounded-xl transition-all text-base"
            >
              My Library
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-sm mx-auto">
            {[
              { value: `${books.length}`, label: "Books" },
              { value: "ETH", label: "Payment" },
              { value: "∞", label: "Bad Luck" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-violet-400">{stat.value}</p>
                <p className="text-xs text-gray-600 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 animate-bounce">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Featured Books */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-violet-600 text-sm font-semibold uppercase tracking-widest mb-2">
              Featured
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Start with these
            </h2>
            <p className="mt-3 text-gray-500 max-w-lg mx-auto">
              Handpicked stories that speak directly to the experience of being
              cosmically unlucky — and surviving it.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-24 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-violet-600 text-sm font-semibold uppercase tracking-widest mb-2">
              Simple Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              How it works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: "🦊",
                title: "Connect Your Wallet",
                description:
                  "Use MetaMask or any WalletConnect-compatible wallet. No account needed — your wallet is your identity.",
              },
              {
                step: "02",
                icon: "📖",
                title: "Choose a Book",
                description:
                  "Browse our collection of literary works written for the persistently unlucky. Each priced in ETH.",
              },
              {
                step: "03",
                icon: "🪰",
                title: "Purchase & Read",
                description:
                  "Send ETH, and the book unlocks instantly. Read online anytime from your personal library.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative bg-white rounded-2xl p-8 border border-gray-200 shadow-sm"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="absolute top-6 right-6 text-gray-100 font-black text-3xl select-none">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote section */}
      <section className="bg-[#06060f] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-3xl sm:text-4xl font-light text-white leading-relaxed italic">
            &ldquo;A fly on the wall sees{" "}
            <span className="text-violet-400 not-italic font-semibold">
              everything
            </span>
            . Perhaps that is the point.&rdquo;
          </p>
          <p className="mt-6 text-gray-600 text-sm">— iamafly</p>
        </div>
      </section>

      {/* All books teaser */}
      <section className="bg-white py-24 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between mb-10 gap-4">
            <div>
              <p className="text-violet-600 text-sm font-semibold uppercase tracking-widest mb-1">
                Full Collection
              </p>
              <h2 className="text-3xl font-bold text-gray-900">All books</h2>
            </div>
            <Link
              href="/books"
              className="inline-flex items-center gap-2 text-violet-600 font-semibold hover:text-violet-700 transition-colors"
            >
              See all {books.length} books
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {books.slice(0, 3).map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
