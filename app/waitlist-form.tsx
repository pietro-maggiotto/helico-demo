"use client";

import { useState, type FormEvent } from "react";

export default function WaitlistForm() {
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
          <label htmlFor="waitlist-email">La tua email</label>
          <div className="waitlist-controls">
            <input
              id="waitlist-email"
              type="email"
              name="email"
              required
              maxLength={254}
              autoComplete="email"
              placeholder="nome@esempio.it"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={status === "sending"}
            />
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Un attimo…" : "Entra in lista"}
            </button>
          </div>
        </>
      )}
      <div className="waitlist-status" role="status">
        {status === "done" && (
          <>
            <strong>Sei in lista.</strong>
            <span>
              Ti scriviamo a {email} quando si aprono le iscrizioni.
            </span>
          </>
        )}
      </div>
    </form>
  );
}
