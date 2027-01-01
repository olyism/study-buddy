"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Headphones, Copy, Check } from "lucide-react";
import Art from "./Art";
import s from "./pilot.module.css";
export default function Entry() {
  const [codes, setCodes] = useState<{ learner: string; parent: string }>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  async function create() {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/pilot/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ op: "create" }),
      });
      if (!res.ok) throw Error();
      setCodes(await res.json());
    } catch {
      setError(
        "Couldn’t create codes. Check your local demo server and try again.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className={s.shell}>
      <div role="banner" className={s.bar}>
        <div className="brand">
          <span>
            <Headphones size={24} />
          </span>
          Study Buddy
        </div>
        <strong>Fictional demo</strong>
      </div>
      <main className={s.home}>
        <div className={s.cover}>
          <Art />
        </div>
        <div className={s.copy}>
          <span className={s.tag}>Family demo</span>
          <h1>
            {codes ? (
              <>
                Your sign-in <em>codes</em>
              </>
            ) : (
              <>
                Ready to <em>explore?</em>
              </>
            )}
          </h1>
          <p>
            {codes
              ? "Copy each code before opening its sign-in page. Codes last seven days. Use separate browsers or sign out between roles."
              : "Create a pair of codes to try the same maths lesson as a learner and a parent. Use fictional data only."}
          </p>
          {!codes && (
            <div className={s.actions}>
              <button className={s.primary} disabled={busy} onClick={create}>
                Create demo codes <ArrowRight size={20} />
              </button>
            </div>
          )}
          <div className={s.entries}>
            {(["learner", "parent"] as const).map((role) => (
              <div key={role}>
                <Link
                  href={`/pilot/${role}`}
                  target={codes ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  {role === "learner" ? "Learner" : "Parent"} sign-in
                  {codes && (
                    <span className="sr-only"> (opens in a new tab)</span>
                  )}{" "}
                  <ArrowRight size={18} />
                </Link>
                {codes && (
                  <button
                    aria-label={`Copy ${role} code ${codes[role]}`}
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(codes[role]);
                        setCopied(role);
                      } catch {
                        setError("Select the code to copy it manually.");
                      }
                    }}
                  >
                    <code>{codes[role]}</code>
                    {copied === role ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                )}
              </div>
            ))}
          </div>
          <span className="sr-only" role="status">
            {copied
              ? copied + " code copied"
              : codes
                ? "Sign-in codes ready"
                : ""}
          </span>
          {error && <p role="alert">{error}</p>}
        </div>
      </main>
    </div>
  );
}
