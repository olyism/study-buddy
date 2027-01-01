"use client";
import { useState } from "react";
import { ArrowRight, Family } from "./icons";
import s from "../../app/pilot/pilot.module.css";

export function FamilyLogin({
  parent,
  change,
  busy,
  onLogin,
}: {
  parent: boolean;
  change: boolean;
  busy: boolean;
  onLogin: (fields: Record<string, string>) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        onLogin(
          Object.fromEntries(Array.from(form, ([k, v]) => [k, String(v)])),
        );
      }}
    >
      {parent ? (
        <>
          <label className={s.answer + " flex-col items-start"}>
            Email address
            <input
              className="w-full"
              type="email"
              required
              autoComplete="username"
              name="email"
            />
          </label>
          <label className={s.answer + " flex-col items-start"}>
            {change ? "Temporary password" : "Password"}
            <input
              className="w-full"
              type="password"
              autoComplete="current-password"
              name="password"
              required
            />
          </label>
          {change && (
            <label className={s.answer + " flex-col items-start"}>
              New password (12+ characters)
              <input
                className="w-full"
                type="password"
                autoComplete="new-password"
                name="newPassword"
                minLength={12}
                required
              />
            </label>
          )}
        </>
      ) : (
        <label className={s.answer + " flex-col items-start"}>
          One-time pairing code
          <input
            className="w-full"
            autoComplete="one-time-code"
            autoCapitalize="none"
            spellCheck={false}
            name="code"
            required
            maxLength={24}
          />
        </label>
      )}
      <div className={s.actions}>
        <button className={s.primary} disabled={busy}>
          {change
            ? "Save password and sign in"
            : parent
              ? "Sign in"
              : "Pair device"}{" "}
          <ArrowRight width={20} aria-hidden />
        </button>
      </div>
    </form>
  );
}

export function FamilyDevices({
  paired,
  busy,
  code,
  manage,
}: {
  paired: boolean;
  busy: boolean;
  code: string;
  manage: (op: "pair" | "revoke") => void;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <section
      aria-label="Account and family"
      className="mt-9 border-t border-current/20 pt-6"
    >
      <h2 className="flex items-center gap-2">
        <Family width={24} aria-hidden />
        Account &amp; family
      </h2>
      <p>
        {paired
          ? "One learner device is connected. Pairing another will sign it out."
          : "Open /learner on the learner’s device, then enter a code below."}
      </p>
      {code && (
        <div className={s.note} role="status">
          <strong>One-time code · valid for 10 minutes</strong>
          <code className="block select-all break-all py-2 text-xl">
            {code}
          </code>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(code);
                setCopied(true);
              } catch {
                setCopied(false);
              }
            }}
          >
            {copied ? "Copied" : "Copy code"}
          </button>
        </div>
      )}
      <div className={s.actions}>
        <button
          className={s.primary}
          disabled={busy}
          onClick={() => {
            setCopied(false);
            manage("pair");
          }}
        >
          {code ? "Replace code" : "Create pairing code"}
        </button>
        <button disabled={busy} onClick={() => manage("revoke")}>
          Revoke device and codes
        </button>
      </div>
    </section>
  );
}
