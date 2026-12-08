import type { ReactNode } from "react";
import Link from "next/link";
import SmoothAnchor from "./smooth-anchor";
import { localePath, type Lang } from "./i18n";

const copy = {
  it: {
    tagline: "Impara un mestiere. Costruisci il tuo futuro.",
    school: "Scuola",
    method: "Il metodo",
    courses: "I percorsi",
    waitlist: "Lista d'attesa",
    business: "Imprese",
    forCompanies: "Per le aziende",
    talk: "Parla con il team",
    contact: "Contatti",
    vat: "P.IVA",
    legal: "Note legali",
    cookie: "Cookie",
    terms: "Termini",
  },
  en: {
    tagline: "Learn a trade. Build your future.",
    school: "School",
    method: "The method",
    courses: "Courses",
    waitlist: "Waitlist",
    business: "Companies",
    forCompanies: "For companies",
    talk: "Talk to the team",
    contact: "Contact",
    vat: "VAT no.",
    legal: "Legal",
    cookie: "Cookies",
    terms: "Terms",
  },
};

type SiteFooterProps = {
  lang: Lang;
  /** Nella home i link alle sezioni scorrono nella pagina. */
  onHome?: boolean;
};

export default function SiteFooter({ lang, onHome = false }: SiteFooterProps) {
  const t = copy[lang];
  const sectionLink = (id: string, label: ReactNode, className?: string) =>
    onHome ? (
      <SmoothAnchor href={`#${id}`} className={className}>
        {label}
      </SmoothAnchor>
    ) : (
      <Link href={localePath(lang, `#${id}`)} className={className}>
        {label}
      </Link>
    );

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-about">
            {sectionLink("inizio", "helico", "site-footer-brand")}
            <p>{t.tagline}</p>
          </div>

          <nav aria-labelledby="footer-scuola">
            <h2 id="footer-scuola">{t.school}</h2>
            <ul>
              <li>{sectionLink("metodo", t.method)}</li>
              <li>{sectionLink("corsi", t.courses)}</li>
              <li>{sectionLink("lista-attesa", t.waitlist)}</li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-imprese">
            <h2 id="footer-imprese">{t.business}</h2>
            <ul>
              <li>
                <Link href={localePath(lang, "/aziende")}>{t.forCompanies}</Link>
              </li>
              <li>
                <Link href={localePath(lang, "/aziende#contatto")}>{t.talk}</Link>
              </li>
            </ul>
          </nav>

          <div className="site-footer-contact">
            <h2>{t.contact}</h2>
            <ul>
              <li>
                <a href="mailto:ciao@helico.it">ciao@helico.it</a>
              </li>
              <li>
                <address>
                  Via dell&apos;Artigianato 8<br />
                  31100 Treviso
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer-legal">
          <p>
            © 2026 Helico S.r.l., {t.vat} 04871230261
          </p>
          <nav aria-label={t.legal}>
            <ul>
              <li>
                <Link href={localePath(lang, "/note-legali#privacy")}>Privacy</Link>
              </li>
              <li>
                <Link href={localePath(lang, "/note-legali#cookie")}>{t.cookie}</Link>
              </li>
              <li>
                <Link href={localePath(lang, "/note-legali#termini")}>{t.terms}</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
