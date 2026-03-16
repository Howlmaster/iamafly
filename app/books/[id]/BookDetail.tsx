"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAccount, useSendTransaction } from "wagmi";
import { parseEther } from "viem";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { Book } from "@/lib/books";
import { hasPurchased, recordPurchase } from "@/lib/purchases";
import { TREASURY_ADDRESS } from "@/lib/wagmiConfig";
import { BookCard } from "@/components/BookCard";
import { books } from "@/lib/books";

type PurchaseStatus =
  | "idle"
  | "confirming"
  | "pending"
  | "success"
  | "error";

export function BookDetail({ book }: { book: Book }) {
  const { address, isConnected } = useAccount();
  const { openConnectModal } = useConnectModal();
  const [purchased, setPurchased] = useState(false);
  const [status, setStatus] = useState<PurchaseStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const { sendTransaction } = useSendTransaction();

  useEffect(() => {
    if (address) {
      setPurchased(hasPurchased(address, book.id));
    }
  }, [address, book.id]);

  const related = books.filter((b) => b.id !== book.id).slice(0, 3);

  function handleBuy() {
    if (!isConnected || !openConnectModal) {
      openConnectModal?.();
      return;
    }
    setStatus("confirming");
  }

  function confirmPurchase() {
    if (!address) return;
    setStatus("pending");
    setErrorMsg("");

    sendTransaction(
      {
        to: TREASURY_ADDRESS,
        value: parseEther(book.price),
      },
      {
        onSuccess: () => {
          recordPurchase(address, book.id);
          setPurchased(true);
          setStatus("success");
        },
        onError: (err) => {
          setStatus("error");
          setErrorMsg(err.message || "Transaction failed. Please try again.");
        },
      }
    );
  }

  return (
    <div className="pt-16">
      {/* Book header */}
      <div className="bg-[#06060f]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Cover */}
            <div className="shrink-0 w-full lg:w-64">
              <div
                className={`relative w-full lg:w-64 h-80 bg-gradient-to-br ${book.coverGradient} rounded-2xl flex flex-col items-center justify-center p-8 shadow-2xl`}
              >
                <p className="text-white/40 text-xs uppercase tracking-widest mb-3">
                  {book.genre}
                </p>
                <h1 className="text-white font-bold text-2xl text-center leading-tight">
                  {book.title}
                </h1>
                <p className="text-white/60 text-sm mt-3">{book.author}</p>
                <div className="absolute bottom-6 right-6 text-5xl opacity-10 select-none">
                  🪰
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <p className="text-violet-400 text-sm uppercase tracking-widest font-semibold mb-2">
                {book.genre}
              </p>
              <h1 className="text-4xl font-bold text-white leading-tight mb-2">
                {book.title}
              </h1>
              <p className="text-gray-400 text-lg mb-6">by {book.author}</p>

              <p className="text-gray-300 leading-relaxed max-w-2xl mb-8">
                {book.longDescription}
              </p>

              {/* Meta */}
              <div className="flex flex-wrap gap-6 mb-8 text-sm text-gray-500">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  {book.pages} pages
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {new Date(book.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long" })}
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 10h16M4 14h8" />
                  </svg>
                  {book.chapters.length} chapters
                </div>
              </div>

              {/* Price + CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div>
                  <p className="text-3xl font-bold text-white">{book.price} ETH</p>
                  <p className="text-gray-500 text-sm">≈ ${book.priceUSD} USD</p>
                </div>

                {purchased ? (
                  <Link
                    href={`/books/${book.id}/read`}
                    className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-8 py-3 rounded-xl transition-all hover:scale-105 shadow-lg shadow-violet-900/40"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Read Now
                  </Link>
                ) : (
                  <button
                    onClick={handleBuy}
                    disabled={status === "pending"}
                    className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white font-semibold px-8 py-3 rounded-xl transition-all hover:scale-105 shadow-lg shadow-violet-900/40 disabled:hover:scale-100"
                  >
                    {status === "pending" ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Processing…
                      </>
                    ) : (
                      <>
                        {isConnected ? "Buy with ETH" : "Connect Wallet to Buy"}
                      </>
                    )}
                  </button>
                )}
              </div>

              {status === "error" && (
                <p className="mt-3 text-red-400 text-sm">{errorMsg}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation modal */}
      {status === "confirming" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <div
              className={`w-full h-24 rounded-xl bg-gradient-to-br ${book.coverGradient} flex items-center justify-center mb-6`}
            >
              <span className="text-white font-bold text-lg text-center px-4">
                {book.title}
              </span>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-1">
              Confirm Purchase
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              You are about to purchase this book with ETH.
            </p>

            <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Book</span>
                <span className="font-medium text-gray-900">{book.title}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Price</span>
                <span className="font-bold text-violet-600">{book.price} ETH</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Network</span>
                <span className="text-gray-700">Ethereum</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStatus("idle")}
                className="flex-1 border border-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmPurchase}
                className="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                Confirm & Pay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success modal */}
      {status === "success" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl text-center">
            <div className="w-16 h-16 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              🪰
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              Purchase Successful!
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              You now own <span className="font-semibold">{book.title}</span>.
              It has been added to your library.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setStatus("idle")}
                className="flex-1 border border-gray-200 text-gray-700 font-medium py-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <Link
                href={`/books/${book.id}/read`}
                className="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-semibold py-3 rounded-xl transition-colors text-center"
              >
                Read Now
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Chapters preview */}
      <div className="bg-gray-50 py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Table of Contents
          </h2>
          <div className="space-y-3">
            {book.chapters.map((chapter) => (
              <div
                key={chapter.id}
                className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-4"
              >
                <span className="text-2xl font-black text-gray-100 w-8 shrink-0 text-center">
                  {chapter.id}
                </span>
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{chapter.title}</p>
                </div>
                {purchased ? (
                  <Link
                    href={`/books/${book.id}/read?chapter=${chapter.id}`}
                    className="text-violet-600 text-sm font-medium hover:text-violet-700 transition-colors"
                  >
                    Read →
                  </Link>
                ) : (
                  <span className="text-gray-300 text-sm">🔒</span>
                )}
              </div>
            ))}
          </div>

          {!purchased && (
            <div className="mt-6 text-center">
              <p className="text-gray-400 text-sm mb-3">
                Purchase to unlock all chapters
              </p>
              <button
                onClick={handleBuy}
                className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white font-semibold px-6 py-2.5 rounded-xl transition-colors text-sm"
              >
                Buy for {book.price} ETH
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Related books */}
      <div className="bg-white py-16 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            You might also like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
