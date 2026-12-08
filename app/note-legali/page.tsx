import type { Metadata } from "next";
import NoteLegaliPage from "../note-legali-page";

export const metadata: Metadata = {
  title: "Note legali — Helico",
  description: "Privacy, cookie e termini di utilizzo del sito Helico.",
};

export default function NoteLegali() {
  return <NoteLegaliPage lang="it" />;
}
