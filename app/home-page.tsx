import SmoothAnchor from "./smooth-anchor";
import IPhoneShowcase from "./iphone-showcase";
import LanguageSwitch from "./language-switch";
import LogoMarquee from "./logo-marquee";
import SiteFooter from "./site-footer";
import WaitlistForm from "./waitlist-form";
import { localePath, type Lang } from "./i18n";

const copy = {
  it: {
    brandLabel: "Helico, inizio",
    navLabel: "Navigazione principale",
    nav: { method: "Metodo", courses: "Percorsi", business: "Aziende" },
    heroWords: ["Impara.", "Ripara."],
    heroSubtitle:
      "Diventa elettricista o idraulico con lezioni pratiche e un coach AI che corregge ogni tuo esercizio.",
    heroCta: "Entra in lista d'attesa",
    heroSecondary: "Scopri il metodo ›",
    factsLabel: "Dettagli del percorso",
    facts: [
      { value: "6 mesi", label: "dal primo giorno al lavoro" },
      { value: "€699", label: "pagamento unico" },
      { value: "AI", label: "feedback su ogni esercizio" },
    ],
    methodTitle: "Il corso, in tasca.",
    methodSubtitle: "Quattro strumenti, un'unica app.",
    coursesTitle: "Un mestiere che fa per te.",
    coursesSubtitle: "Due percorsi pratici, lo stesso investimento.",
    courseDuration: "5–6 mesi",
    courses: [
      {
        name: "Elettricista",
        description:
          "Impianti, cablaggio e sicurezza: competenze pratiche per lavorare sul campo.",
      },
      {
        name: "Idraulico",
        description:
          "Installazione, riparazione e manutenzione degli impianti idraulici.",
      },
    ],
    courseLink: "Entra in lista",
    businessTitle: "Competenze che servono alle imprese.",
    businessText:
      "Forma nuovi talenti e trova le persone giuste per la tua azienda con percorsi pensati insieme a chi lavora sul campo.",
    businessLink: "Scopri il percorso aziende",
    waitlistTitle: "Entra nella lista d'attesa.",
    waitlistText: "Ricevi un aggiornamento quando si aprono le iscrizioni.",
  },
  en: {
    brandLabel: "Helico, top of page",
    navLabel: "Main navigation",
    nav: { method: "Method", courses: "Courses", business: "Companies" },
    heroWords: ["Learn.", "Repair."],
    heroSubtitle:
      "Become an electrician or plumber with hands-on lessons and an AI coach that reviews every exercise you do.",
    heroCta: "Join the waitlist",
    heroSecondary: "See the method ›",
    factsLabel: "Course details",
    facts: [
      { value: "6 months", label: "from day one to the job" },
      { value: "€699", label: "one-time payment" },
      { value: "AI", label: "feedback on every exercise" },
    ],
    methodTitle: "The course, in your pocket.",
    methodSubtitle: "Four tools, one app.",
    coursesTitle: "A trade that fits you.",
    coursesSubtitle: "Two hands-on courses, the same investment.",
    courseDuration: "5–6 months",
    courses: [
      {
        name: "Electrician",
        description:
          "Systems, wiring and safety: practical skills for working in the field.",
      },
      {
        name: "Plumber",
        description:
          "Installation, repair and maintenance of plumbing systems.",
      },
    ],
    courseLink: "Join the list",
    businessTitle: "Skills that companies need.",
    businessText:
      "Train new talent and find the right people for your company, with courses designed together with people who work in the field.",
    businessLink: "See the company program",
    waitlistTitle: "Join the waitlist.",
    waitlistText: "Get an update when enrollment opens.",
  },
} as const;

export default function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <main className="site-shell home-page" lang={lang}>
      <header className="home-nav" id="inizio">
        <SmoothAnchor
          href="#inizio"
          className="home-brand"
          aria-label={t.brandLabel}
        >
          helico
        </SmoothAnchor>
        <div className="home-nav-end">
          <nav className="home-nav-links" aria-label={t.navLabel}>
            <SmoothAnchor href="#metodo">{t.nav.method}</SmoothAnchor>
            <SmoothAnchor href="#corsi">{t.nav.courses}</SmoothAnchor>
            <a href={localePath(lang, "/aziende")}>{t.nav.business}</a>
          </nav>
          <LanguageSwitch lang={lang} />
        </div>
      </header>

      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="hero-eyebrow">Helico</p>
          <h1 className="hero-headline" id="hero-title">
            <span className="hero-word hero-word--plain">{t.heroWords[0]}</span>{" "}
            <span className="hero-word hero-word--gradient">
              {t.heroWords[1]}
            </span>
          </h1>
          <p className="hero-subtitle">{t.heroSubtitle}</p>
          <div className="hero-actions">
            <SmoothAnchor className="primary-cta" href="#lista-attesa">
              {t.heroCta}
            </SmoothAnchor>
            <SmoothAnchor className="hero-secondary" href="#metodo">
              {t.heroSecondary}
            </SmoothAnchor>
          </div>
          <div className="hero-facts" aria-label={t.factsLabel}>
            {t.facts.map((fact) => (
              <div key={fact.value}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="method-section" id="metodo">
        <div className="iphone-section-heading">
          <h2>{t.methodTitle}</h2>
          <p>{t.methodSubtitle}</p>
        </div>
        <IPhoneShowcase lang={lang} />
      </section>

      <section className="course-section" id="corsi">
        <div className="content-wrap">
          <div className="section-heading">
            <h2>{t.coursesTitle}</h2>
            <p>{t.coursesSubtitle}</p>
          </div>
          <div className="course-grid">
            {t.courses.map((course) => (
              <article className="course-card" key={course.name}>
                <p className="course-duration">{t.courseDuration}</p>
                <h3>{course.name}</h3>
                <p className="course-description">{course.description}</p>
                <div className="course-footer">
                  <strong className="course-price">€699</strong>
                  <SmoothAnchor className="course-link" href="#lista-attesa">
                    {t.courseLink} <span aria-hidden="true">→</span>
                  </SmoothAnchor>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="business-section">
        <div className="content-wrap business-inner">
          <div>
            <h2>{t.businessTitle}</h2>
            <p>{t.businessText}</p>
          </div>
          <a
            className="text-link business-link"
            href={localePath(lang, "/aziende")}
          >
            {t.businessLink} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="content-wrap business-logos">
          <LogoMarquee lang={lang} />
        </div>
      </section>

      <section className="waitlist-section" id="lista-attesa">
        <div className="content-wrap waitlist-inner">
          <div className="waitlist-copy">
            <h2>{t.waitlistTitle}</h2>
            <p>{t.waitlistText}</p>
          </div>
          <WaitlistForm lang={lang} />
        </div>
      </section>

      <SiteFooter lang={lang} onHome />
    </main>
  );
}
