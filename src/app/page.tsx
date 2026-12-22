"use client";
import { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  CircleHelp,
  ShieldCheck,
  X,
  RotateCcw,
  ClipboardList,
  GraduationCap,
} from "lucide-react";
import { type Item } from "../content/items";
import { reports, observations } from "../content/report";
import { type Response } from "../learning/lesson";
import {
  begin,
  record,
  replaceLast,
  snapshot,
  sydneyDate,
  due,
} from "../learning/practice";
import { useProgress } from "./useProgress";
import { Weekly, Languages, labels } from "./Weekly";
import Buddy from "./Buddy";

function Question({
  item,
  submit,
}: {
  item: Item;
  submit: (response: Response) => void;
}) {
  const [error, setError] = useState("");
  const sent = useRef(false);
  function send(response: Response) {
    if (sent.current) return;
    sent.current = true;
    submit(response);
  }
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const value = String(data.get("value")).trim();
        const choices = (item.groups ?? []).map((_, i) =>
          Number(data.get("g" + i) ?? -1),
        );
        if (choices.includes(-1))
          return setError("Choose an option for each step first.");
        if (!/^\d{1,7}(\.\d{1,2})?$/.test(value))
          return setError("Enter a number such as 25 or 12.50.");
        send({ choices, value: Number(value) });
      }}
    >
      <h1>{item.prompt}</h1>
      {item.groups?.map(({ label, options }, i) => (
        <fieldset key={label}>
          <legend>{label}</legend>
          <div className="flex flex-wrap gap-2">
            {options.map((option, j) => (
              <label className="choice" key={option}>
                <input
                  type="radio"
                  className="sr-only"
                  name={"g" + i}
                  value={j}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <label className="block">
        Your answer
        <span className="number">
          {!item.unit && "$"}
          <input
            inputMode="decimal"
            name="value"
            placeholder="Enter a number"
            autoComplete="off"
            aria-label="Your answer"
          />
          {item.unit}
        </span>
      </label>
      {error && (
        <p className="text-red-800" role="alert">
          {error}
        </p>
      )}
      <div className="actions">
        <button className="primary">
          Continue <ArrowRight />
        </button>
        <button type="button" onClick={() => send(null)}>
          I’m not sure
        </button>
      </div>
    </form>
  );
}

type Stage =
  "start" | "quiz" | "example" | "check" | "result" | "parent" | "weekly";
export default function Home() {
  const [stage, setStage] = useState<Stage>("start");
  const { history, save, status, download, erase, eraseError } = useProgress();
  const session = history.sessions.at(-1);
  const count = session?.attempts.length ?? 0;
  const resume = !!session && count < 4;
  const ready = status !== "loading";
  const delayed = ready && !resume && due(history, sydneyDate()) !== undefined;

  const [locale, setLocale] = useState<keyof typeof reports>("zh-Hans");
  const dialog = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const { focus, path, marks, observation, outcome } = snapshot(history);
  const copy = reports[locale];
  const start = stage === "start";
  const parent = stage === "parent" || stage === "weekly";
  const t = labels[parent ? locale : "en-AU"];
  useEffect(() => {
    if (!start) main.current?.focus();
    window.scrollTo(0, 0);
  }, [stage, count, start]);
  function reset() {
    setStage("start");
  }
  function launch() {
    save(begin(history, sydneyDate()));
    setStage(count === 3 ? (session?.checking ? "check" : "example") : "quiz");
  }
  function submit(value: Response) {
    save(record(history, value, sydneyDate()));
    if (stage === "check") setStage("result");
    else if (count === 2) setStage("example");
  }
  return (
    <div className="shell">
      <header>
        <div className="brand">
          <span>
            <BookOpen size={26} strokeWidth={2.6} />
          </span>
          Study Buddy
        </div>
        <button className="help" onClick={() => dialog.current?.showModal()}>
          <CircleHelp size={19} />
          How it works
        </button>
      </header>
      <dialog ref={dialog} aria-label="How it works">
        <button
          aria-label="Close"
          className="float-right"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <h2>How it works</h2>
        <ol className="list-decimal pl-5 space-y-3 my-5">
          <li>
            Try three questions on your own. You can choose “I’m not sure”.
          </li>
          <li>See a worked example based on your answers.</li>
          <li>
            Try one new question and share the result with a parent on this
            device.
          </li>
        </ol>
        <p>{labels["en-AU"].privacy}</p>
      </dialog>
      <div className="centre">
        {status === "temporary" && (
          <div className="warning" role="alert">
            {t.temporary} {eraseError && t.failed}
          </div>
        )}
        <main
          tabIndex={-1}
          ref={main}
          className={start ? "welcome" : ""}
          lang={parent ? locale : "en-AU"}
        >
          {start && (
            <>
              <div className="intro">
                <div className="badge">
                  <GraduationCap size={19} /> Years 7–8 <b>·</b> Maths
                </div>
                <h1>
                  Percentages
                  <br />
                  <span>in practice</span>
                </h1>
                <p>
                  {resume
                    ? "Pick up where you left off. " +
                      count +
                      " of 4 questions submitted."
                    : delayed
                      ? "Start with a question from an earlier lesson to see what you remember."
                      : "Explore discounts and sale prices with three quick questions and a personalised challenge."}
                </p>
                <div className="facts">
                  <span>
                    <Clock3 />5 min
                  </span>
                  <span>
                    <ClipboardList />3 questions + 1 check
                  </span>
                </div>
                <div className="start-buttons">
                  <button
                    disabled={!ready}
                    className="primary"
                    onClick={launch}
                  >
                    {resume ? "Resume lesson" : "Start lesson"} <ArrowRight />
                  </button>
                  <button
                    className="report-link"
                    disabled={!ready}
                    onClick={() => setStage("weekly")}
                  >
                    <ClipboardList size={18} />
                    Weekly report
                  </button>
                </div>
              </div>
              <div className="art">
                <Buddy />
              </div>
            </>
          )}
          {!start && !parent && (
            <div className="progress">
              <span>
                {stage === "quiz"
                  ? "Question " + (count + 1) + " of 3"
                  : stage === "example"
                    ? "Worked example"
                    : stage === "check"
                      ? "Final check"
                      : "Lesson complete"}
              </span>
              <div>
                {[0, 1, 2, 3, 4].map((i) => (
                  <i
                    key={i}
                    className={
                      i <=
                      (stage === "quiz" ? count : stage === "example" ? 3 : 4)
                        ? "on"
                        : ""
                    }
                  />
                ))}
              </div>
            </div>
          )}
          {stage === "quiz" && session?.current.mode === "delayed" && (
            <div className="badge mb-4">Memory check</div>
          )}
          {(stage === "quiz" || stage === "check") && (
            <Question
              key={count}
              item={session!.current.item}
              submit={submit}
            />
          )}
          {stage === "example" && (
            <>
              <h1>{path.title}</h1>
              <p>{path.example}</p>
              <figure>
                <div className="flex gap-1" aria-hidden>
                  {Array.from({ length: focus === 3 ? 12 : 10 }, (_, i) => (
                    <i key={i} className={i < path.parts ? "on" : ""} />
                  ))}
                </div>
                <figcaption>{path.bar}</figcaption>
              </figure>
              <button
                className="primary"
                onClick={() => {
                  save(replaceLast(history, { ...session!, checking: true }));
                  setStage("check");
                }}
              >
                Try a fresh question <ArrowRight />
              </button>
            </>
          )}
          {stage === "result" && (
            <>
              <h1>
                {outcome === "correct"
                  ? "You got it!"
                  : outcome === "skipped"
                    ? "Here’s how it works"
                    : "Let’s work it through"}
              </h1>
              <p>{path.check.prompt}</p>
              <div className="note">{path.solution}</div>
              <p>{path.next}</p>
              <div className="actions">
                <button className="primary" onClick={() => setStage("parent")}>
                  Parent view <ArrowRight />
                </button>
                <button onClick={reset}>
                  <RotateCcw size={18} />
                  Start again
                </button>
              </div>
            </>
          )}
          {parent && <Languages locale={locale} choose={setLocale} />}
          {stage === "weekly" && (
            <Weekly
              history={history}
              locale={locale}
              home={reset}
              download={download}
              erase={() => {
                erase();
                reset();
              }}
            />
          )}
          {stage === "parent" && (
            <>
              <h1 className="mt-6">{copy.title}</h1>
              <dl>
                {[
                  [
                    copy.strength,
                    [...copy.skills, copy.stretch]
                      .filter((_, i) => marks[i])
                      .join(locale === "en-AU" ? " · " : "、") || copy.none,
                  ],
                  [copy.focus, copy.skills[focus] ?? copy.stretch],
                  [copy.check, copy[outcome]],
                  [copy.home, copy.ask[focus]],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>
                      {value}
                      {label === copy.focus && observation && (
                        <div>{observations[locale][observation]}</div>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="actions">
                <button className="primary" onClick={() => setStage("result")}>
                  {copy.back}
                </button>
                <button onClick={() => setStage("weekly")}>{t.title}</button>
                <button onClick={reset}>{copy.reset}</button>
              </div>
            </>
          )}
        </main>
        {!start && !parent && stage !== "result" && (
          <button className="mt-5" onClick={reset}>
            Pause lesson
          </button>
        )}
        <footer lang={parent ? locale : "en-AU"}>
          <ShieldCheck size={17} />
          {status === "temporary"
            ? t.temporary
            : start
              ? "Saved on this browser only. Anyone using this profile can see progress."
              : t.saved}
        </footer>
      </div>
    </div>
  );
}
