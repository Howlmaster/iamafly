import { books, getBookById } from "@/lib/books";
import { notFound } from "next/navigation";
import { BookDetail } from "./BookDetail";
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
  if (!book) return { title: "Book Not Found — iamafly" };
  return {
    title: `${book.title} by ${book.author} — iamafly`,
    description: book.description,
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = getBookById(id);
  if (!book) notFound();

  return <BookDetail book={book} />;
}
