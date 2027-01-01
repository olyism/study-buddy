"use client";
import * as Toggle from "@radix-ui/react-toggle";
import { useEffect, useCallback, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Clock3,
  FastForward,
  Headphones,
  Lightbulb,
  LockKeyhole,
  LogOut,
  RotateCcw,
  UserRound,
} from "lucide-react";
import {
  draft,
  move,
  observed,
  parentView,
  plans,
  start,
  tasks,
} from "../../learning/pilot";
import Link from "next/link";
import { CheckOption } from "../../components/ui/Choices";
import { FamilyLogin, FamilyDevices } from "../../components/ui/FamilyAccess";
import Art from "./Art";
import s from "./pilot.module.css";

function Parent({
  view,
  choose,
}: {
  view: ReturnType<typeof parentView>;
  choose: (p: (typeof plans)[number]) => void;
}) {
  const { update, plan, note, after } = view;
  return (
    <>
      <span className={s.tag}>Tutor update</span>
      <h1>“{update}”</h1>
      {plan && (
        <p>
          Your original plan · <b>{plan}</b>
        </p>
      )}
      {note && (
        <div className={s.note} role="status">
          <strong>Shared with you</strong>
          <p>{note}</p>
        </div>
      )}
      {(!plan || note) && (
        <>
          <h2>
            {note ? "What will you do now?" : "What would you do tonight?"}
          </h2>
          <div className={s.actions}>
            {plans.map((p) => (
              <Toggle.Root
                key={p}
                pressed={after === p}
                onClick={() => choose(p)}
              >
                {after === p && <Check size={18} />}
                {p}
              </Toggle.Root>
            ))}
          </div>
        </>
      )}
      <p role="status">
        {after
          ? after === plan
            ? "You kept your plan."
            : `You changed your plan to “${after}”.`
          : plan && !note
            ? "Plan selected."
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
  const [change, setChange] = useState(false);
  const [code, setCode] = useState("");

  const parent = role === "parent";
  const [snapshot, setSnapshot] = useState<Snapshot>();
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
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
          if (op !== "read") setError(data.error ?? "");
          return;
        }
        if (!res.ok && res.status !== 409) throw Error();
        if (family && parent && !data.pairing) setCode("");
        setSnapshot(data);
        setChange(false);
        if (op !== "read" || res.status === 409) setError(data.error ?? "");
        if (op === "move" && res.ok) setPrivate(fields.event === "private");
        if (data.view.approval) setPrivate(false);
      } catch {
        if (current !== sequence.current) return;
        setSnapshot(undefined);
        setError(
          "Couldn’t reach the demo. Reload to check your latest progress.",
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
    [role, family, parent],
  );
  const signedIn = !!snapshot;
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
  const { scene, task, hint, attempts, approval } = state;
  const item = tasks[task],
    last = attempts.at(-1);
  const home = !snapshot || (scene === "choose" && !parent);
  const heading = useRef<HTMLDivElement>(null);
  useEffect(() => {
    heading.current?.querySelector("h1")?.setAttribute("tabindex", "-1");
    window.scrollTo(0, 0);
    heading.current?.querySelector("h1")?.focus();
  }, [scene, parent, signedIn, loading]);
  const arrow = <ArrowRight size={21} />;
  return (
    <div className={s.shell} data-parent={parent} aria-busy={busy}>
      <div role="banner" className={s.bar}>
        <div className="brand">
          <span>
            <Headphones size={24} />
          </span>
          Study Buddy
        </div>
        {snapshot ? (
          <div className={s.controls}>
            {!parent && (
              <button disabled={busy} onClick={() => send("reset")}>
                <RotateCcw size={17} />
                Reset
              </button>
            )}
            <button disabled={busy} onClick={() => request("logout")}>
              <LogOut size={17} />
              Sign out
            </button>
          </div>
        ) : family ? (
          <span className="text-sm font-bold">Invite only</span>
        ) : (
          <Link href="/pilot">Demo setup</Link>
        )}
      </div>
      <div className={s.center}>
        <div role="region" aria-label="Demo progress" className={s.strip}>
          <strong>
            <span />
            {family ? "Family account · sample work" : "Fictional demo"}
          </strong>
          <span>
            {!snapshot
              ? parent
                ? "Parent"
                : "Learner"
              : parent
                ? "Family view"
                : scene !== "invite" && task === "badges"
                  ? "Day 1 · Schoolwork"
                  : "Day 5 · Follow-up"}
          </span>
        </div>
        <main ref={heading} className={home ? s.home : s.card}>
          {loading ? (
            <h1>Opening Study Buddy…</h1>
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
                  {parent ? "Parent" : "Learner"} <em>sign-in</em>
                </h1>
                <p>
                  {parent
                    ? "See what your learner has chosen to share."
                    : "Pick up your maths session where you left off."}
                </p>
                {family ? (
                  <FamilyLogin
                    parent={parent}
                    change={change}
                    busy={busy}
                    onLogin={(fields) => request("login", fields)}
                  />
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
                        {parent ? "Parent code" : "Learner code"}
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
                        Sign in {arrow}
                      </button>
                      <Link href="/pilot">Get demo codes</Link>
                    </div>
                  </form>
                )}
              </div>
            </>
          ) : parent && "update" in snapshot.view ? (
            <>
              <Parent view={snapshot.view} choose={(plan) => send({ plan })} />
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
                      Year 8 maths &nbsp; · &nbsp; Ratios
                    </span>
                    <h1>
                      My badges
                      <br />
                      <em>question</em>
                    </h1>
                    <p>
                      Split the tour merch before the show. Ready to give it a
                      go?
                    </p>
                    <div className={s.actions}>
                      <button
                        className={s.primary}
                        onClick={() => send("choose")}
                      >
                        Start question {arrow}
                      </button>
                      <button className={s.plain} onClick={() => send("pass")}>
                        Pass
                      </button>
                    </div>
                  </div>
                </>
              )}
              {scene === "question" && (
                <>
                  <span className={s.tag}>
                    {task === "badges" ? "Tour badges" : "Rehearsal"} · Ratios
                  </span>
                  <h1>{item.title}</h1>
                  <p>{item.question}</p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      send({
                        answer: Number(
                          new FormData(e.currentTarget).get("answer"),
                        ),
                      });
                    }}
                  >
                    <label className={s.answer}>
                      <span className="text-sm">Your answer</span>
                      <input
                        required
                        name="answer"
                        aria-label="Your answer"
                        inputMode="decimal"
                        pattern="[0-9]+([.][0-9]+)?"
                        title="Enter a positive number or zero"
                        maxLength={9}
                        aria-describedby="answer-unit"
                      />
                      <span id="answer-unit">{item.unit}</span>
                    </label>
                    {hint && (
                      <div role="status" className={s.note}>
                        {item.hint}
                      </div>
                    )}
                    <div className={s.actions}>
                      <button className={s.primary}>
                        Check answer {arrow}
                      </button>
                      {!hint && (
                        <button type="button" onClick={() => send("hint")}>
                          <Lightbulb size={18} />
                          Hint
                        </button>
                      )}
                      <button
                        type="button"
                        className={s.plain}
                        onClick={() => send({ answer: null })}
                      >
                        I’m unsure
                      </button>
                    </div>
                  </form>
                </>
              )}
              {scene === "result" && last && (
                <>
                  <span className={s.tag}>
                    {last.response === null
                      ? "Skipped"
                      : hint
                        ? "With a hint"
                        : "No hint used"}
                  </span>
                  <h1>
                    {last.response === null
                      ? "We can pause here."
                      : last.response === item.key
                        ? "That’s right!"
                        : "Want another try?"}
                  </h1>
                  <p>
                    {last.response === null
                      ? "You can try again or move on."
                      : last.response === item.key
                        ? item.working
                        : `${last.response} ${item.unit} doesn’t match the split. Try again or move on.`}
                  </p>
                  <div className={s.actions}>
                    {last.response !== item.key && (
                      <button onClick={() => send("retry")}>Try again</button>
                    )}
                    {task === "badges" ? (
                      <button
                        className={s.primary}
                        onClick={() => send("later")}
                      >
                        <FastForward size={19} />
                        Demo · Four days later
                      </button>
                    ) : (
                      <button
                        className={s.primary}
                        onClick={() => send("review")}
                      >
                        {attempts.some((a) => a.response !== null)
                          ? "Review note"
                          : "Finish"}{" "}
                        {arrow}
                      </button>
                    )}
                  </div>
                </>
              )}
              {scene === "invite" && (
                <>
                  <span className={s.tag}>
                    <Clock3 size={17} />
                    Four days later
                  </span>
                  <h1>Time for rehearsal?</h1>
                  <p>
                    Your tutor has a new question for you. It’s up to you
                    whether to try it.
                  </p>
                  <div className={s.actions}>
                    <button
                      className={s.primary}
                      onClick={() => send("accept")}
                    >
                      Give it a go {arrow}
                    </button>
                    <button onClick={() => send("pass")}>Finish here</button>
                  </div>
                </>
              )}
              {scene === "review" && (
                <>
                  <span className={s.tag}>
                    <UserRound size={16} />
                    Tutor note · To your parent
                  </span>
                  <h1 aria-live="polite">
                    {approval
                      ? "You shared this note."
                      : "What feels OK to share?"}
                  </h1>
                  <p>Choose what goes in. Changing anything stops sharing.</p>
                  <div
                    className="flex flex-wrap gap-x-5 gap-y-1.5"
                    role="group"
                    aria-label="Details to share"
                  >
                    {(["badges", "rehearsal"] as const).map(
                      (t) =>
                        observed(state, t) && (
                          <CheckOption
                            key={t}
                            label={t === "badges" ? "Tour badges" : "Rehearsal"}
                            checked={state.include[t]}
                            onChange={() => send({ toggle: t })}
                          />
                        ),
                    )}
                  </div>
                  <div className={s.note} aria-live="polite">
                    {draft(state) ??
                      "No details selected. Nothing will be shared."}
                  </div>
                  <div className={s.actions}>
                    {!approval && draft(state) && (
                      <button
                        className={s.primary}
                        onClick={() => {
                          send("approve");
                        }}
                      >
                        Share this note
                      </button>
                    )}
                    <button
                      onClick={() => {
                        send("private");
                        setPrivate(true);
                      }}
                    >
                      {approval ? "Withdraw sharing" : "Keep private"}
                    </button>
                  </div>
                  {privateChoice && (
                    <p role="status">
                      Private. Your parent can’t open this note.
                    </p>
                  )}
                </>
              )}
              {scene === "done" && (
                <>
                  <span className={s.tag}>Session closed</span>
                  <h1>All done for today.</h1>
                  <p>Nothing was shared.</p>
                </>
              )}
            </>
          )}
          {error && <p role="alert">{error}</p>}
        </main>
        <div role="contentinfo" className={s.foot}>
          <LockKeyhole size={16} />
          {!snapshot
            ? family
              ? parent
                ? "Use your invited email address."
                : "Ask your parent to create a code in Account & family."
              : "Use the code from your demo setup."
            : parent
              ? "Only approved notes appear here."
              : approval
                ? "You can withdraw sharing at any time."
                : "You choose what your parent sees."}
        </div>
      </div>
    </div>
  );
}
