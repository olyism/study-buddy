"use client";
import { useText } from "../../i18n/Language";
import { LanguageSelector } from "../../components/ui/LanguageSelector";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Headphones, Copy, Check } from "lucide-react";
import Art from "./Art";
import s from "./pilot.module.css";
export default function Entry() {
  const tr = useText();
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
      setError("Couldn’t create codes. Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className={s.shell}>
      <title>{tr("Family demo · Study Buddy")}</title>
      <div role="banner" className={s.bar}>
        <div className="brand">
          <span>
            <Headphones size={24} />
          </span>
          Study Buddy
        </div>
        <LanguageSelector />
        <strong>{tr("Fictional demo")}</strong>
      </div>
      <main className={s.home}>
        <div className={s.cover}>
          <Art />
        </div>
        <div className={s.copy}>
          <span className={s.tag}>{tr("Family demo")}</span>
          <h1>
            {codes ? (
              <>
                {tr("Your sign-in")} <em>{tr("codes")}</em>
              </>
            ) : (
              <>
                {tr("Ready to")} <em>{tr("explore?")}</em>
              </>
            )}
          </h1>
          <p>
            {codes
              ? tr(
                  "Use one code on each device. Share only the other person’s code and sign-in page with them. Both codes last seven days.",
                )
              : tr(
                  "Create a pair of codes to try the same maths lesson as a learner and a parent. Use fictional data only.",
                )}
          </p>
          {!codes && (
            <div className={s.actions}>
              <button className={s.primary} disabled={busy} onClick={create}>
                {tr("Create demo codes")} <ArrowRight size={20} />
              </button>
            </div>
          )}
          <div className={s.entries}>
            {(["learner", "parent"] as const).map((role) => (
              <div key={role}>
                <Link
                  href={`/pilot?role=${role}`}
                  target={codes ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  {role === "learner" ? tr("Learner") : tr("Parent")}{" "}
                  {tr("sign-in")}
                  {codes && (
                    <span className="sr-only">
                      {" "}
                      {tr("(opens in a new tab)")}
                    </span>
                  )}{" "}
                  <ArrowRight size={18} />
                </Link>
                {codes && (
                  <button
                    aria-label={tr("Copy {role} code {code}", {
                      role: tr(role),
                      code: codes[role],
                    })}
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
              ? tr.content(copied) + tr(" code copied")
              : codes
                ? tr("Sign-in codes ready")
                : ""}
          </span>
          {error && <p role="alert">{tr.content(error)}</p>}
        </div>
      </main>
    </div>
  );
}
