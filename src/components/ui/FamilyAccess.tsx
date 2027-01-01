"use client";
import { useText } from "../../i18n/Language";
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
  const tr = useText();
  return (
    <form
      onInvalid={(event) => {
        const input = event.target;
        if (!(input instanceof HTMLInputElement)) return;
        const messages: Record<string, string> = {
          email: tr("Enter a valid email address."),
          password: change
            ? tr("Enter your temporary password.")
            : tr("Enter your password."),
          newPassword: tr("Choose a new password of at least 12 characters."),
          code: tr("Enter your pairing code."),
        };
        input.setCustomValidity(messages[input.name] ?? "");
      }}
      onInput={(event) => {
        if (event.target instanceof HTMLInputElement)
          event.target.setCustomValidity("");
      }}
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
            {tr("Email address")}
            <input
              className="w-full"
              type="email"
              required
              autoComplete="username"
              name="email"
            />
          </label>
          <label className={s.answer + " flex-col items-start"}>
            {change ? tr("Temporary password") : tr("Password")}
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
              {tr("New password (12+ characters)")}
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
          {tr("One-time pairing code")}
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
            ? tr("Save password and sign in")
            : parent
              ? tr("Sign in")
              : tr("Pair device")}{" "}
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
  const tr = useText();
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");
  return (
    <section
      aria-label={tr("Account & family")}
      className="mt-9 border-t border-current/20 pt-6"
    >
      <h2 className="flex items-center gap-2">
        <Family width={24} aria-hidden />
        {tr("Account & family")}
      </h2>
      <p>
        {paired
          ? tr(
              "One learner device is connected. Pairing another will sign it out.",
            )
          : tr(
              "Open /learner on the learner’s device, then enter a code below.",
            )}
      </p>
      {code && (
        <div className={s.note} role="status">
          <strong>{tr("One-time code · valid for 10 minutes")}</strong>
          <code className="block select-all break-all py-2 text-xl">
            {code}
          </code>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(code);
                setCopy("copied");
              } catch {
                setCopy("failed");
              }
            }}
          >
            {copy === "copied" ? tr("Copied") : tr("Copy code")}
          </button>
          {copy === "failed" && (
            <p>
              {tr("Couldn’t copy the code. Select it and copy it manually.")}
            </p>
          )}
        </div>
      )}
      <div className={s.actions}>
        <button
          className={s.primary}
          disabled={busy}
          onClick={() => {
            setCopy("idle");
            manage("pair");
          }}
        >
          {code ? tr("Replace code") : tr("Create pairing code")}
        </button>
        <button disabled={busy} onClick={() => manage("revoke")}>
          {tr("Revoke device and codes")}
        </button>
      </div>
    </section>
  );
}
