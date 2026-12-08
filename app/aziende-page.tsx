import Link from "next/link";
import LanguageSwitch from "./language-switch";
import LogoMarquee from "./logo-marquee";
import SiteFooter from "./site-footer";
import { localePath, type Lang } from "./i18n";

const copy = {
  it: {
    brandLabel: "Helico, torna alla home",
    back: "Torna alla home",
    title: "Nuove competenze pratiche per la tua impresa.",
    intro:
      "Forma elettricisti e idraulici con percorsi che uniscono lezioni online, esercizi pratici e feedback di un coach AI.",
    cta: "Parliamo della tua squadra",
    training: "Formazione",
    perEmployee: "per dipendente",
    placement: "Inserimento in azienda",
    perHire: "per diplomato assunto",
    classes: "Le classi sono composte da circa 20 persone.",
    contactTitle: "Costruiamo insieme il prossimo percorso.",
    contactText: "Il modulo di contatto sarà disponibile a breve.",
    formLabel: "Modulo di contatto aziende",
    emailLabel: "Email aziendale",
    emailPlaceholder: "Presto disponibile",
    submit: "In apertura",
  },
  en: {
    brandLabel: "Helico, back to home",
    back: "Back to home",
    title: "New practical skills for your company.",
    intro:
      "Train electricians and plumbers with courses that combine online lessons, hands-on exercises and feedback from an AI coach.",
    cta: "Let's talk about your team",
    training: "Training",
    perEmployee: "per employee",
    placement: "Placement",
    perHire: "per graduate hired",
    classes: "Classes are made up of about 20 people.",
    contactTitle: "Let's build the next course together.",
    contactText: "The contact form will be available soon.",
    formLabel: "Company contact form",
    emailLabel: "Work email",
    emailPlaceholder: "Coming soon",
    submit: "Opening soon",
  },
};

export default function AziendePage({ lang }: { lang: Lang }) {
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
            className="inline-flex min-h-11 items-center text-sm text-[#45464a] hover:text-[#2447c8]"
          >
            {t.back}
          </Link>
          <LanguageSwitch lang={lang} path="/aziende" />
        </div>
      </header>

      <section className="mx-auto grid w-[min(1120px,calc(100%-48px))] gap-12 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-end md:py-28">
        <div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.03em] md:text-7xl">
            {t.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#45464a]">
            {t.intro}
          </p>
          <Link
            href="#contatto"
            className="mt-8 inline-flex min-h-14 items-center justify-center rounded-full bg-[#2447c8] px-6 text-sm font-semibold text-white! transition-transform active:scale-[0.97]"
          >
            {t.cta}
          </Link>
        </div>

        <dl className="grid gap-8 border-t border-black/15 pt-6 sm:grid-cols-2 md:grid-cols-1">
          <div>
            <dt className="text-sm text-[#45464a]">{t.training}</dt>
            <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em]">
              €1.500
              <span className="ml-2 text-base font-normal tracking-normal text-[#45464a]">
                {t.perEmployee}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-[#45464a]">{t.placement}</dt>
            <dd className="mt-2 text-3xl font-semibold tracking-[-0.03em]">
              €2.000
              <span className="ml-2 text-base font-normal tracking-normal text-[#45464a]">
                {t.perHire}
              </span>
            </dd>
          </div>
          <p className="text-sm leading-relaxed text-[#45464a]">{t.classes}</p>
        </dl>
      </section>

      <section className="mx-auto w-[min(1120px,calc(100%-48px))] border-t border-black/15 py-8 md:py-10">
        <LogoMarquee lang={lang} />
      </section>

      <section
        id="contatto"
        className="bg-[#131313] py-16 text-[#f5f5f2] md:py-24"
      >
        <div className="mx-auto grid w-[min(1120px,calc(100%-48px))] gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="max-w-xl text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-5xl">
              {t.contactTitle}
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/75">
              {t.contactText}
            </p>
          </div>
          <form aria-label={t.formLabel}>
            <label
              htmlFor="azienda-email"
              className="mb-2 block text-sm font-semibold"
            >
              {t.emailLabel}
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="azienda-email"
                type="email"
                disabled
                placeholder={t.emailPlaceholder}
                className="min-h-12 min-w-0 flex-1 rounded-full border border-white/30 bg-white/10 px-4 text-sm text-white placeholder:text-white/65 disabled:cursor-not-allowed"
              />
              <button
                type="button"
                disabled
                className="min-h-12 rounded-full border border-white/30 px-5 text-sm font-semibold text-white/75 disabled:cursor-not-allowed"
              >
                {t.submit}
              </button>
            </div>
          </form>
        </div>
      </section>

      <SiteFooter lang={lang} />
    </main>
  );
}
