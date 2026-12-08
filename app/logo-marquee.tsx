import type { CSSProperties } from "react";
import Image from "next/image";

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

export default function LogoMarquee() {
  return (
    <section aria-labelledby="loghi-titolo">
      <div className="mx-auto grid w-[min(1120px,calc(100%-48px))] gap-5 border-t border-black/15 py-8 md:grid-cols-[auto_minmax(0,1fr)] md:items-center md:gap-12 md:py-10">
        <h2 id="loghi-titolo" className="text-sm text-[#45464a]">
          Pensato per imprese come
        </h2>
        <div className="logo-marquee">
          {[false, true].map((isCopy) => (
            <ul
              key={isCopy ? "copia" : "loghi"}
              className="logo-marquee-group"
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
    </section>
  );
}
