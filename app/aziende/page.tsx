import type { Metadata } from "next";
import AziendePage from "../aziende-page";

export const metadata: Metadata = {
  title: "Per le aziende — Helico",
  description:
    "Forma nuovi elettricisti e idraulici con percorsi pratici pensati per le imprese.",
};

export default function Aziende() {
  return <AziendePage lang="it" />;
}
