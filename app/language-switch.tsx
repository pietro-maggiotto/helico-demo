import { localePath, type Lang } from "./i18n";

const languages = [
  { code: "it", name: "Italiano" },
  { code: "en", name: "English" },
] as const;

type LanguageSwitchProps = {
  lang: Lang;
  /** Percorso della pagina corrente senza prefisso di lingua. */
  path?: string;
};

export default function LanguageSwitch({ lang, path = "" }: LanguageSwitchProps) {
  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={lang === "it" ? "Lingua" : "Language"}
    >
      {languages.map(({ code, name }) =>
        code === lang ? (
          <span key={code} aria-current="true" aria-label={`${name} (${code.toUpperCase()})`}>
            {code.toUpperCase()}
          </span>
        ) : (
          <a
            key={code}
            href={localePath(code, path)}
            hrefLang={code}
            lang={code}
            aria-label={`${name} (${code.toUpperCase()})`}
          >
            {code.toUpperCase()}
          </a>
        ),
      )}
    </div>
  );
}
