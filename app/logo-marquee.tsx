import type { CSSProperties } from "react";
import Image from "next/image";
import type { Lang } from "./i18n";

const logos = [
  { name: "Ariston Group", file: "ariston-group", width: 134, height: 35 },
  { name: "BTicino", file: "bticino", width: 129, height: 27 },
  { name: "Iren Energia", file: "iren-energia", width: 81, height: 58 },
  { name: "CRS Impianti e Costruzioni", file: "crs-impianti", width: 106, height: 44 },
  { name: "Engie Home Services", file: "engie-home-services", width: 100, height: 47 },
  { name: "SITE", file: "site", width: 87, height: 53 },
  { name: "Cefla", file: "cefla", width: 78, height: 60 },
  { name: "Gemmo", file: "gemmo", width: 105, height: 44 },
];

export default function LogoMarquee({ lang }: { lang: Lang }) {
  return (
    <div className="logo-strip">
      <p id="loghi-titolo" className="logo-strip-title">
        {lang === "it" ? "Ci hanno già scelto" : "Already chosen by"}
      </p>
      <div className="logo-marquee">
        {[false, true].map((isCopy) => (
          <ul
            key={isCopy ? "copia" : "loghi"}
            className="logo-marquee-group"
            aria-labelledby={isCopy ? undefined : "loghi-titolo"}
            aria-hidden={isCopy || undefined}
          >
            {logos.map((logo) => (
              <li
                key={logo.file}
                className="logo-marquee-item"
                style={{ "--logo-height": `${logo.height}px` } as CSSProperties}
              >
                <Image
                  src={`/images/loghi/${logo.file}.png`}
                  alt={isCopy ? "" : logo.name}
                  width={logo.width}
                  height={logo.height}
                  loading="eager"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
