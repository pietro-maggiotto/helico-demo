import type { Metadata } from "next";
import NoteLegaliPage from "../../note-legali-page";

export const metadata: Metadata = {
  title: "Legal notes — Helico",
  description: "Privacy, cookies and terms of use of the Helico website.",
};

export default function NoteLegaliEn() {
  return <NoteLegaliPage lang="en" />;
}
