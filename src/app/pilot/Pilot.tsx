"use client";
import { Session, Invitation } from "../../components/learner/Session";
import { WorkProvider } from "../../components/learner/work";
import ex from "../../components/learner/exercise.module.css";
import type { World } from "../../components/learner/world";
import type { PlainMessage } from "../../i18n/messages";
import { useText } from "../../i18n/Language";
import { LanguageSelector } from "../../components/ui/LanguageSelector";

import * as Toggle from "@radix-ui/react-toggle";
import { useEffect, useCallback, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Headphones,
  LockKeyhole,
  LogOut,
  RotateCcw,
  UserRound,
} from "lucide-react";
import { move, parentView, plans, start } from "../../learning/pilot";
import Link from "next/link";

import { FamilyLogin, FamilyDevices } from "../../components/ui/FamilyAccess";
import dynamic from "next/dynamic";
import Art from "./Art";
import s from "./pilot.module.css";

const classic: World = {
  primary: s.primary,
  secondary: s.plain,
  kicker: s.tag,
  cue: s.note,
};
const CloudClub = dynamic(() =>
  import("../learner/cloud-club/CloudClub").then((m) => m.CloudClub),
);

function Parent({
  view,
  choose,
}: {
  view: ReturnType<typeof parentView>;
  choose: (p: (typeof plans)[number]) => void;
}) {
  const tr = useText();
  const { update, plan, note, after } = view;
  return (
    <>
      <span className={s.tag}>{tr("Tutor update")}</span>
      <h1>{tr("“{update}”", { update: tr.content(update) })}</h1>
      {plan && (
        <p>
          {tr("Your original plan ·")} <b>{tr(plan)}</b>
        </p>
      )}
      {note && (
        <div className={s.note} role="status">
          <strong>{tr("Shared with you")}</strong>
          <p>{view.translatedNotes?.[tr.locale] ?? note}</p>
        </div>
      )}
      {(!plan || note) && (
        <>
          <h2>
            {note
              ? tr("What will you do now?")
              : tr("What would you do tonight?")}
          </h2>
          <div className={s.actions}>
            {plans.map((p) => (
              <Toggle.Root
                key={p}
                pressed={after === p}
                onClick={() => choose(p)}
              >
                {after === p && <Check size={18} />}
                {tr(p)}
              </Toggle.Root>
            ))}
          </div>
        </>
      )}
      <p role="status">
        {after
          ? after === plan
            ? tr("You kept your plan.")
            : tr("You changed your plan to “{plan}”.", { plan: tr(after) })
          : plan && !note
            ? tr("Plan selected.")
            : ""}
      </p>
    </>
  );
}
type Role = "parent" | "learner";
type Snapshot = {
  paired?: boolean;
  view: ReturnType<typeof start> | ReturnType<typeof parentView>;
  version: string;
};
export default function Pilot({
  role,
  family = false,
}: {
  role: Role;
  family?: boolean;
}) {
  const [club, setClub] = useState(false);
  const [change, setChange] = useState(false);
  const [code, setCode] = useState("");

  const tr = useText();
  const parent = role === "parent";
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const signedIn = !!snapshot;
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<PlainMessage | "">("");
  const pending = useRef(false);
  const sequence = useRef(0);
  const reading = useRef(false);
  const [privateChoice, setPrivate] = useState(false);
  const request = useCallback(
    async (op: string, fields: Record<string, unknown> = {}) => {
      if (pending.current || (op === "read" && reading.current)) return;
      if (op === "read") reading.current = true;
      const current = ++sequence.current;
      if (op !== "read") {
        pending.current = true;
        setBusy(true);
        setError("");
      }
      const post = (action: string) =>
        fetch(family ? "/api/family" : "/pilot/session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ role, op: action, ...fields }),
          cache: "no-store",
        });
      try {
        let res = await post(op);
        if (op === "login" && res.ok) res = await post("read");
        const data = await res.json();
        if (current !== sequence.current) return;
        if (op === "pair" && res.ok) {
          setCode(data.code);
          return;
        }
        if (op === "revoke" && res.ok) {
          setCode("");
          setSnapshot((old) => old && { ...old, paired: false });
          setError("Learner access revoked.");
          return;
        }
        if (op === "logout" && res.ok) {
          setChange(false);
          setCode("");
          setSnapshot(undefined);
          setPrivate(false);
          return;
        }
        if (res.status === 401) {
          setCode("");
          if (op === "login") setChange(!!data.change);
          setSnapshot(undefined);
          setPrivate(false);
          if (!family) {
            if (op !== "read")
              setError(
                "Check your code and sign-in page. Demo codes expire after seven days.",
              );
          } else if (op === "login") {
            if (!parent)
              setError(
                "Check your pairing code or ask your parent for a new one.",
              );
            else if (!data.change)
              setError(
                "Check your sign-in details or ask for a fresh invitation.",
              );
            else if (
              data.error === "Choose a different password and try again."
            )
              setError("Choose a different password and try again.");
            else setError("Choose a new password of at least 12 characters.");
          } else if (signedIn) {
            setError(
              parent
                ? "Please sign in again to continue."
                : "This device is no longer connected. Ask your parent for a new pairing code.",
            );
          }
          return;
        }
        if (!res.ok && res.status !== 409) {
          if (!family) throw Error();
          setCode("");
          setSnapshot(undefined);
          setError(
            res.status === 403
              ? "This action isn’t available for your account."
              : res.status === 400
                ? "Check the information you entered and try again."
                : "Family access is unavailable.",
          );
          return;
        }
        if (family && parent && !data.pairing) setCode("");
        setSnapshot(data);
        setChange(false);
        if (res.status === 409)
          setError("This view changed. Please review it and try again.");
        else if (op !== "read") setError("");
        if (op === "move" && res.ok) setPrivate(fields.event === "private");
        if (data.view.approval) setPrivate(false);
      } catch {
        if (current !== sequence.current) return;
        setCode("");
        setSnapshot(undefined);
        setError(
          family
            ? "Couldn’t connect to your family account. Please reload and try again."
            : "Couldn’t reach the demo. Reload to check your latest progress.",
        );
      } finally {
        if (op === "read") reading.current = false;
        if (op !== "read") {
          pending.current = false;
          setBusy(false);
        }
        if (current === sequence.current) setLoading(false);
      }
    },
    [role, family, parent, signedIn],
  );
  useEffect(() => {
    const sync = () => {
      if (!document.hidden) void request("read");
    };
    const timer = signedIn ? undefined : window.setTimeout(sync, 0);
    const poll = signedIn ? window.setInterval(sync, 3000) : undefined;
    window.addEventListener("pageshow", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearTimeout(timer);
      clearInterval(poll);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [signedIn, request]);
  const state = snapshot && "scene" in snapshot.view ? snapshot.view : start();
  function send(event: Parameters<typeof move>[1]) {
    void request("move", { event, version: snapshot?.version });
  }
  const { scene, task, approval } = state;
  const home = !snapshot || (scene === "choose" && !parent);
  const heading = useRef<HTMLDivElement>(null);
  useEffect(() => {
    heading.current?.querySelector("h1")?.setAttribute("tabindex", "-1");
    window.scrollTo(0, 0);
    heading.current?.querySelector("h1")?.focus();
  }, [scene, parent, signedIn, loading, club]);
  const arrow = <ArrowRight size={21} />;
  return (
    <WorkProvider
      lifetime={
        signedIn + ":" + scene + ":" + task + ":" + state.attempts.length
      }
    >
      {family && !parent && snapshot && club && "scene" in snapshot.view ? (
        <CloudClub
          family
          state={snapshot.view}
          send={send}
          busy={busy}
          exit={() => setClub(false)}
          error={error ? tr(error) : ""}
        />
      ) : (
        <div
          className={s.shell}
          data-writing={!parent && scene === "question"}
          data-parent={parent}
          aria-busy={busy}
        >
          <title>
            {family
              ? parent
                ? tr("Parent · Study Buddy")
                : tr("Learner · Study Buddy")
              : parent
                ? tr("Parent demo · Study Buddy")
                : tr("Learner demo · Study Buddy")}
          </title>
          <div role="banner" className={s.bar}>
            <div className="brand">
              <span>
                <Headphones size={24} />
              </span>
              Study Buddy
            </div>
            <LanguageSelector />
            {snapshot ? (
              <div className={s.controls}>
                {family && !parent && (
                  <button onClick={() => setClub(true)}>Cloud Club</button>
                )}
                {!parent && (
                  <button disabled={busy} onClick={() => send("reset")}>
                    <RotateCcw size={17} />
                    {tr("Reset")}
                  </button>
                )}
                <button disabled={busy} onClick={() => request("logout")}>
                  <LogOut size={17} />
                  {tr("Sign out")}
                </button>
              </div>
            ) : family ? (
              <span className="text-sm font-bold">{tr("Invite only")}</span>
            ) : (
              <Link href="/pilot">{tr("Demo setup")}</Link>
            )}
          </div>
          <div className={s.center}>
            <div
              role="region"
              aria-label={family ? tr("Family activity") : tr("Demo progress")}
              className={s.strip}
            >
              <strong>
                <span />
                {family
                  ? tr("Family account · sample work")
                  : tr("Fictional demo")}
              </strong>
              <span>
                {!snapshot
                  ? parent
                    ? tr("Parent")
                    : tr("Learner")
                  : parent
                    ? tr("Family view")
                    : scene !== "invite" && task === "badges"
                      ? tr("Day 1 · Schoolwork")
                      : tr("Day 5 · Follow-up")}
              </span>
            </div>
            <main ref={heading} className={home ? s.home : s.card}>
              {loading ? (
                <h1>{tr("Opening Study Buddy…")}</h1>
              ) : !snapshot ? (
                <>
                  <div className={s.cover}>
                    {parent ? (
                      <div className={s.orbit}>
                        <UserRound size={100} />
                      </div>
                    ) : (
                      <Art />
                    )}
                  </div>
                  <div className={s.copy}>
                    <h1>
                      {parent ? tr("Parent") : tr("Learner")}
                      {tr.locale === "en-AU" ? " " : ""}
                      <em>{tr("sign-in")}</em>
                    </h1>
                    <p>
                      {parent
                        ? tr("See what your learner has chosen to share.")
                        : tr("Pick up your maths session where you left off.")}
                    </p>
                    {family ? (
                      <>
                        {error && <p role="alert">{tr(error)}</p>}
                        <FamilyLogin
                          parent={parent}
                          change={change}
                          busy={busy}
                          onLogin={(fields) => request("login", fields)}
                        />
                      </>
                    ) : (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          void request("login", {
                            code: new FormData(e.currentTarget).get("code"),
                          });
                        }}
                      >
                        <label className={s.answer + " flex-col items-start"}>
                          <span className="text-sm font-bold">
                            {parent ? tr("Parent code") : tr("Learner code")}
                          </span>
                          <input
                            className="w-full"
                            name="code"
                            type="password"
                            autoComplete="off"

                            required
                            maxLength={32}
                          />
                        </label>
                        <div className={s.actions}>
                          <button disabled={busy} className={s.primary}>
                            {tr("Sign in")} {arrow}
                          </button>
                          <Link href="/pilot">{tr("Get demo codes")}</Link>
                        </div>
                      </form>
                    )}
                  </div>
                </>
              ) : parent && "update" in snapshot.view ? (
                <>
                  <Parent
                    view={snapshot.view}
                    choose={(plan) => send({ plan })}
                  />
                  {family && (
                    <FamilyDevices
                      paired={!!snapshot.paired}
                      busy={busy}
                      code={code}
                      manage={(op) => request(op)}
                    />
                  )}
                </>
              ) : (
                <>
                  {home && (
                    <>
                      <div className={s.cover}>
                        <Art />
                      </div>
                      <div className={s.copy}>
                        <span className={s.tag}>
                          {tr("Year 8 maths · Ratios")}
                        </span>
                        <h1>
                          {tr("My badges")}
                          <br />
                          <em>{tr("question")}</em>
                        </h1>
                        <p>
                          {tr(
                            "Split the tour merch before the show. Ready to give it a go?",
                          )}
                        </p>
                        <div className={s.actions}>
                          <Invitation send={send} world={classic} />
                        </div>
                      </div>
                    </>
                  )}
                  {!home && (
                    <fieldset
                      disabled={busy}
                      className={scene === "question" ? ex.surface : s.flow}
                    >
                      <Session
                        state={state}
                        send={send}
                        world={classic}
                        privateChoice={privateChoice}
                      />
                    </fieldset>
                  )}
                </>
              )}
              {error && (!family || snapshot) && (
                <p
                  role={
                    error === "Learner access revoked." ? "status" : "alert"
                  }
                >
                  {tr(error)}
                </p>
              )}
            </main>
            <div role="contentinfo" className={s.foot}>
              <LockKeyhole size={16} />
              {!snapshot
                ? family
                  ? parent
                    ? tr("Use your invited email address.")
                    : tr(
                        "Ask your parent to create a code in Account & family.",
                      )
                  : tr("Use the code from your demo setup.")
                : parent
                  ? tr("Only approved notes appear here.")
                  : approval
                    ? tr("You can withdraw sharing at any time.")
                    : tr("You choose what your parent sees.")}
            </div>
          </div>
        </div>
      )}
    </WorkProvider>
  );
}
