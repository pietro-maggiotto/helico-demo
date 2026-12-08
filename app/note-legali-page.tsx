import Link from "next/link";
import LanguageSwitch from "./language-switch";
import SiteFooter from "./site-footer";
import { localePath, type Lang } from "./i18n";

const copy = {
  it: {
    brandLabel: "Helico, torna alla home",
    back: "Torna alla home",
    title: "Note legali",
    updated: "Ultimo aggiornamento: 8 dicembre 2026",
    privacy: [
      "Il titolare del trattamento è Helico S.r.l., Via dell'Artigianato 8, 31100 Treviso.",
      "Raccogliamo solo l'indirizzo email che inserisci nella lista d'attesa. Lo usiamo per avvisarti quando si aprono le iscrizioni, non per altro, e non lo cediamo a terzi.",
    ],
    privacyRights:
      "Lo conserviamo fino all'apertura delle iscrizioni o finché non ci chiedi di cancellarlo. Per accedere ai tuoi dati, correggerli o cancellarli scrivi a",
    cookieTitle: "Cookie",
    cookie:
      "Questo sito non usa cookie di profilazione né strumenti di tracciamento di terze parti.",
    termsTitle: "Termini",
    terms: [
      "Helico è in fase di lancio: i corsi non sono ancora acquistabili. L'iscrizione alla lista d'attesa è gratuita e non comporta alcun obbligo di acquisto.",
      "Prezzi e durata dei percorsi indicati sul sito possono cambiare prima dell'apertura delle iscrizioni.",
    ],
  },
  en: {
    brandLabel: "Helico, back to home",
    back: "Back to home",
    title: "Legal notes",
    updated: "Last updated: 8 December 2026",
    privacy: [
      "The data controller is Helico S.r.l., Via dell'Artigianato 8, 31100 Treviso, Italy.",
      "We only collect the email address you enter in the waitlist. We use it to let you know when enrollment opens, for nothing else, and we don't share it with third parties.",
    ],
    privacyRights:
      "We keep it until enrollment opens or until you ask us to delete it. To access, correct or delete your data, write to",
    cookieTitle: "Cookies",
    cookie:
      "This site doesn't use profiling cookies or third-party tracking tools.",
    termsTitle: "Terms",
    terms: [
      "Helico is in its launch phase: courses can't be purchased yet. Joining the waitlist is free and carries no obligation to buy.",
      "Prices and course length shown on the site may change before enrollment opens.",
    ],
  },
};

export default function NoteLegaliPage({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <main className="min-h-screen bg-[#f5f5f2] text-[#131313]" lang={lang}>
      <header className="mx-auto flex w-[min(1120px,calc(100%-48px))] items-center justify-between py-6">
        <Link
          href={localePath(lang)}
          className="text-xl font-semibold tracking-[-0.05em]"
          aria-label={t.brandLabel}
        >
          helico
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href={localePath(lang)}
            className="inline-flex min-h-11 items-center text-sm"
          >
            {t.back}
          </Link>
          <LanguageSwitch lang={lang} path="/note-legali" />
        </div>
      </header>

      <article className="mx-auto w-[min(1120px,calc(100%-48px))] py-12 md:py-20">
        <h1 className="text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-6xl">
          {t.title}
        </h1>
        <p className="mt-4 text-sm text-[#45464a]">{t.updated}</p>

        <div className="mt-12 grid max-w-2xl gap-12 leading-relaxed text-[#45464a]">
          <section id="privacy">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#131313]">
              Privacy
            </h2>
            {t.privacy.map((paragraph) => (
              <p className="mt-4" key={paragraph}>
                {paragraph}
              </p>
            ))}
            <p className="mt-4">
              {t.privacyRights}{" "}
              <a href="mailto:ciao@helico.it" className="underline">
                ciao@helico.it
              </a>
              .
            </p>
          </section>

          <section id="cookie">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#131313]">
              {t.cookieTitle}
            </h2>
            <p className="mt-4">{t.cookie}</p>
          </section>

          <section id="termini">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#131313]">
              {t.termsTitle}
            </h2>
            {t.terms.map((paragraph) => (
              <p className="mt-4" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </section>
        </div>
      </article>

      <SiteFooter lang={lang} />
    </main>
  );
}
