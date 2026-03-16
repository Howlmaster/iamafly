"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { useSearchParams } from "next/navigation";
import { Book } from "@/lib/books";
import { hasPurchased } from "@/lib/purchases";

export function Reader({ book }: { book: Book }) {
  const { address, isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const searchParams = useSearchParams();
  const initialChapter = parseInt(searchParams.get("chapter") || "1", 10);

  const [purchased, setPurchased] = useState<boolean | null>(null);
  const [activeChapter, setActiveChapter] = useState(initialChapter);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (address) {
      setPurchased(hasPurchased(address, book.id));
    } else if (!isConnected) {
      setPurchased(false);
    }
  }, [address, isConnected, book.id]);

  const chapter = book.chapters.find((c) => c.id === activeChapter) ?? book.chapters[0];
  const progress = Math.round((activeChapter / book.chapters.length) * 100);

  // Loading state
  if (purchased === null) {
    return (
      <div className="pt-16 min-h-screen bg-[#fafaf8] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Not connected
  if (!isConnected) {
    return (
      <div className="pt-16 min-h-screen bg-[#fafaf8] flex items-center justify-center px-4">
        <div className="max-w-sm w-full text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Connect Your Wallet
          </h1>
          <p className="text-gray-500 text-sm mb-6">
            Please connect your wallet to verify your purchase and read this
            book.
          </p>
          <button
            onClick={openConnectModal}
            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Connect Wallet
          </button>
          <Link
            href={`/books/${book.id}`}
            className="block mt-3 text-sm text-gray-400 hover:text-gray-600"
          >
            ← Back to book
          </Link>
        </div>
      </div>
    );
  }

  // Not purchased
  if (!purchased) {
    return (
      <div className="pt-16 min-h-screen bg-[#fafaf8] flex items-center justify-center px-4">
        <div className="max-w-sm w-full text-center">
          <div
            className={`w-24 h-32 bg-gradient-to-br ${book.coverGradient} rounded-xl mx-auto flex items-center justify-center mb-6 shadow-lg`}
          >
            <span className="text-white font-bold text-xs text-center px-2">
              {book.title}
            </span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Purchase Required
          </h1>
          <p className="text-gray-500 text-sm mb-6">
            You haven&apos;t purchased this book yet. Buy it for{" "}
            <span className="font-semibold text-violet-600">{book.price} ETH</span> to
            start reading.
          </p>
          <Link
            href={`/books/${book.id}`}
            className="w-full block bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition-colors"
          >
            Buy This Book
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-[#fafaf8]">
      {/* Progress bar */}
      <div className="fixed top-16 left-0 right-0 z-40 h-0.5 bg-gray-200">
        <div
          className="h-full bg-violet-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex min-h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-72 bg-white border-r border-gray-200 overflow-y-auto transition-transform duration-300 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          {/* Book info */}
          <div className={`p-4 bg-gradient-to-br ${book.coverGradient}`}>
            <Link
              href={`/books/${book.id}`}
              className="text-white/70 text-xs flex items-center gap-1 mb-3 hover:text-white transition-colors"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to details
            </Link>
            <p className="text-white font-bold text-sm">{book.title}</p>
            <p className="text-white/60 text-xs mt-0.5">{book.author}</p>
            <div className="mt-3 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-white/70 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-white/50 text-xs mt-1">{progress}% complete</p>
          </div>

          {/* Chapters */}
          <nav className="p-4">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              Chapters
            </p>
            <ul className="space-y-1">
              {book.chapters.map((ch) => (
                <li key={ch.id}>
                  <button
                    onClick={() => {
                      setActiveChapter(ch.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                      ch.id === activeChapter
                        ? "bg-violet-50 text-violet-700 font-semibold"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    <span className="text-gray-300 mr-2 font-mono text-xs">
                      {String(ch.id).padStart(2, "0")}
                    </span>
                    {ch.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Backdrop for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main reading area */}
        <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-8 py-12">
          {/* Mobile header */}
          <div className="flex items-center justify-between mb-8 lg:hidden">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 text-sm text-gray-500 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
              </svg>
              Chapters
            </button>
            <span className="text-xs text-gray-400">{progress}% read</span>
          </div>

          {/* Chapter header */}
          <div className="mb-10">
            <p className="text-violet-500 text-sm font-semibold uppercase tracking-widest mb-2">
              Chapter {chapter.id}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              {chapter.title}
            </h1>
            <div className="mt-4 h-px bg-gray-200" />
          </div>

          {/* Chapter content */}
          <div className="prose-reader">
            {chapter.content.split("\n\n").map((paragraph, i) => (
              <p key={i} className="mb-6 text-[1.1rem] leading-[1.9] text-gray-700">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Chapter navigation */}
          <div className="mt-16 flex items-center justify-between border-t border-gray-200 pt-8">
            <button
              onClick={() => setActiveChapter((p) => Math.max(1, p - 1))}
              disabled={activeChapter === 1}
              className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Previous
            </button>

            <span className="text-xs text-gray-400">
              {activeChapter} / {book.chapters.length}
            </span>

            {activeChapter < book.chapters.length ? (
              <button
                onClick={() => setActiveChapter((p) => Math.min(book.chapters.length, p + 1))}
                className="flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700 transition-colors"
              >
                Next
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ) : (
              <Link
                href="/library"
                className="flex items-center gap-2 text-sm font-medium text-violet-600 hover:text-violet-700 transition-colors"
              >
                My Library
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
