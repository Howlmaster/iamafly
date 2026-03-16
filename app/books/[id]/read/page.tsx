import { Suspense } from "react";
import { books, getBookById } from "@/lib/books";
import { notFound } from "next/navigation";
import { Reader } from "./Reader";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return books.map((book) => ({ id: book.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const book = getBookById(id);
  if (!book) return { title: "Not Found — iamafly" };
  return { title: `Reading: ${book.title} — iamafly` };
}

export default async function ReadPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = getBookById(id);
  if (!book) notFound();

  return (
    <Suspense
      fallback={
        <div className="pt-16 min-h-screen bg-[#fafaf8] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <Reader book={book} />
    </Suspense>
  );
}
