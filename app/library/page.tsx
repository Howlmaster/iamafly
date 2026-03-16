import { LibraryView } from "./LibraryView";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Library — iamafly",
  description: "Your purchased e-books on iamafly.",
};

export default function LibraryPage() {
  return <LibraryView />;
}
