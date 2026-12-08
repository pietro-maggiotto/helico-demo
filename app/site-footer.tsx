import type { ReactNode } from "react";
import Link from "next/link";
import SmoothAnchor from "./smooth-anchor";

type SiteFooterProps = {
  /** Nella home i link alle sezioni scorrono nella pagina. */
  onHome?: boolean;
};

export default function SiteFooter({ onHome = false }: SiteFooterProps) {
  const sectionLink = (id: string, label: ReactNode, className?: string) =>
    onHome ? (
      <SmoothAnchor href={`#${id}`} className={className}>
        {label}
      </SmoothAnchor>
    ) : (
      <Link href={`/#${id}`} className={className}>
        {label}
      </Link>
    );

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div className="site-footer-about">
            {sectionLink("inizio", "helico", "site-footer-brand")}
            <p>Impara un mestiere. Costruisci il tuo futuro.</p>
          </div>

          <nav aria-labelledby="footer-scuola">
            <h2 id="footer-scuola">Scuola</h2>
            <ul>
              <li>{sectionLink("metodo", "Il metodo")}</li>
              <li>{sectionLink("corsi", "I percorsi")}</li>
              <li>{sectionLink("lista-attesa", "Lista d'attesa")}</li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-imprese">
            <h2 id="footer-imprese">Imprese</h2>
            <ul>
              <li>
                <Link href="/aziende">Per le aziende</Link>
              </li>
              <li>
                <Link href="/aziende#contatto">Parla con il team</Link>
              </li>
            </ul>
          </nav>

          <div className="site-footer-contact">
            <h2>Contatti</h2>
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
          <p>© 2026 Helico S.r.l., P.IVA 04871230261</p>
          <nav aria-label="Note legali">
            <ul>
              <li>
                <Link href="/note-legali#privacy">Privacy</Link>
              </li>
              <li>
                <Link href="/note-legali#cookie">Cookie</Link>
              </li>
              <li>
                <Link href="/note-legali#termini">Termini</Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
