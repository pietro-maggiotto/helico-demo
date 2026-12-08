"use client";

import { useState, type FormEvent } from "react";
import type { Lang } from "./i18n";

const copy = {
  it: {
    label: "La tua email",
    placeholder: "nome@esempio.it",
    submit: "Entra in lista",
    sending: "Un attimo…",
    doneTitle: "Sei in lista.",
    done: (email: string) =>
      `Ti scriviamo a ${email} quando si aprono le iscrizioni.`,
  },
  en: {
    label: "Your email",
    placeholder: "name@example.com",
    submit: "Join the list",
    sending: "One moment…",
    doneTitle: "You're on the list.",
    done: (email: string) => `We'll write to ${email} when enrollment opens.`,
  },
};

export default function WaitlistForm({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    // Demo: l'email non viene inviata né salvata, la conferma è simulata.
    window.setTimeout(() => setStatus("done"), 700);
  };

  return (
    <form className="waitlist-form" onSubmit={handleSubmit}>
      {status !== "done" && (
        <>
          <label htmlFor="waitlist-email">{t.label}</label>
          <div className="waitlist-controls">
            <input
              id="waitlist-email"
              type="email"
              name="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder={t.placeholder}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={status === "sending"}
            />
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? t.sending : t.submit}
            </button>
          </div>
        </>
      )}
      <div className="waitlist-status" role="status">
        {status === "done" && (
          <>
            <strong>{t.doneTitle}</strong>
            <span>{t.done(email)}</span>
          </>
        )}
      </div>
    </form>
  );
}
