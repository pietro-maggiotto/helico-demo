export type Lang = "it" | "en";

/** Percorso interno nella lingua indicata: "" è la home, "#id" una sua sezione. */
export function localePath(lang: Lang, path = "") {
  const base = lang === "en" ? "/en" : "";
  if (path.startsWith("#")) return `${base || "/"}${path}`;
  return `${base}${path}` || "/";
}
