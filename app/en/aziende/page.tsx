import type { Metadata } from "next";
import AziendePage from "../../aziende-page";

export const metadata: Metadata = {
  title: "For companies — Helico",
  description:
    "Train new electricians and plumbers with hands-on courses designed for companies.",
};

export default function AziendeEn() {
  return <AziendePage lang="en" />;
}
