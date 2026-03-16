"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAccount } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { getPurchasedBooks } from "@/lib/purchases";
import { books, getBookById } from "@/lib/books";
import { BookCard } from "@/components/BookCard";

export function LibraryView() {
  const { address, isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const [purchasedIds, setPurchasedIds] = useState<string[]>([]);

  useEffect(() => {
    if (address) {
      setPurchasedIds(getPurchasedBooks(address));
    }
  }, [address]);

  const purchasedBooks = purchasedIds
    .map((id) => getBookById(id))
    .filter(Boolean) as (typeof books)[0][];

  if (!isConnected) {
    return (
      <div className="pt-16">
        <div className="bg-[#06060f] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">
              Your Books
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              My Library
            </h1>
          </div>
        </div>

        <div className="bg-gray-50 py-32 px-4 flex items-center justify-center">
          <div className="max-w-sm w-full text-center">
            <div className="w-20 h-20 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-5 text-4xl">
              🪰
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Connect Your Wallet
            </h2>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Your library is linked to your wallet address. Connect to see all
              the books you&apos;ve purchased.
            </p>
            <button
              onClick={openConnectModal}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              Connect Wallet
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Header */}
      <div className="bg-[#06060f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-violet-400 text-sm font-semibold uppercase tracking-widest mb-2">
                Your Books
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold text-white">
                My Library
              </h1>
              <p className="text-gray-500 mt-2 text-sm">
                Wallet:{" "}
                <span className="font-mono text-gray-400">
                  {address?.slice(0, 6)}…{address?.slice(-4)}
                </span>
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 text-center">
              <p className="text-3xl font-bold text-violet-400">
                {purchasedBooks.length}
              </p>
              <p className="text-gray-500 text-xs mt-0.5">
                {purchasedBooks.length === 1 ? "Book" : "Books"} Owned
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-gray-50 py-16 min-h-[50vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {purchasedBooks.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📚</div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Your library is empty
              </h2>
              <p className="text-gray-500 text-sm mb-6 max-w-xs mx-auto">
                You haven&apos;t purchased any books yet. Browse the collection and
                find your first story.
              </p>
              <Link
                href="/books"
                className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
              >
                Browse Books
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          ) : (
            <>
              <h2 className="text-lg font-semibold text-gray-700 mb-6">
                {purchasedBooks.length} book
                {purchasedBooks.length !== 1 ? "s" : ""} in your collection
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {purchasedBooks.map((book) => (
                  <BookCard key={book.id} book={book} purchased />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Discover more */}
      {purchasedBooks.length > 0 && (
        <div className="bg-white py-16 border-t border-gray-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Discover more stories
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              There are more books waiting for you in the collection.
            </p>
            <Link
              href="/books"
              className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              Browse All Books
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
