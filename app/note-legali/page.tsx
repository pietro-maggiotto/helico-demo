import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "../site-footer";

export const metadata: Metadata = {
  title: "Note legali — Helico",
  description: "Privacy, cookie e termini di utilizzo del sito Helico.",
};

export default function NoteLegaliPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#131313]">
      <header className="mx-auto flex w-[min(1120px,calc(100%-48px))] items-center justify-between py-6">
        <Link
          href="/"
          className="text-xl font-semibold tracking-[-0.05em]"
          aria-label="Helico, torna alla home"
        >
          helico
        </Link>
        <Link href="/" className="inline-flex min-h-11 items-center text-sm">
          Torna alla home
        </Link>
      </header>

      <article className="mx-auto w-[min(1120px,calc(100%-48px))] py-12 md:py-20">
        <h1 className="text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-6xl">
          Note legali
        </h1>
        <p className="mt-4 text-sm text-[#45464a]">
          Ultimo aggiornamento: 8 dicembre 2026
        </p>

        <div className="mt-12 grid max-w-2xl gap-12 leading-relaxed text-[#45464a]">
          <section id="privacy">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#131313]">
              Privacy
            </h2>
            <p className="mt-4">
              Il titolare del trattamento è Helico S.r.l., Via
              dell&apos;Artigianato 8, 31100 Treviso.
            </p>
            <p className="mt-4">
              Raccogliamo solo l&apos;indirizzo email che inserisci nella lista
              d&apos;attesa. Lo usiamo per avvisarti quando si aprono le
              iscrizioni, non per altro, e non lo cediamo a terzi.
            </p>
            <p className="mt-4">
              Lo conserviamo fino all&apos;apertura delle iscrizioni o finché
              non ci chiedi di cancellarlo. Per accedere ai tuoi dati,
              correggerli o cancellarli scrivi a{" "}
              <a href="mailto:ciao@helico.it" className="underline">
                ciao@helico.it
              </a>
              .
            </p>
          </section>

          <section id="cookie">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#131313]">
              Cookie
            </h2>
            <p className="mt-4">
              Questo sito non usa cookie di profilazione né strumenti di
              tracciamento di terze parti.
            </p>
          </section>

          <section id="termini">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#131313]">
              Termini
            </h2>
            <p className="mt-4">
              Helico è in fase di lancio: i corsi non sono ancora acquistabili.
              L&apos;iscrizione alla lista d&apos;attesa è gratuita e non
              comporta alcun obbligo di acquisto.
            </p>
            <p className="mt-4">
              Prezzi e durata dei percorsi indicati sul sito possono cambiare
              prima dell&apos;apertura delle iscrizioni.
            </p>
          </section>
        </div>
      </article>

      <SiteFooter />
    </main>
  );
}
