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
import { quiz, type Item } from "../content/items";
import { reports, observations } from "../content/report";
import { review, type Response } from "../learning/lesson";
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

type Stage = "start" | "quiz" | "example" | "check" | "result" | "parent";
export default function Home() {
  const [stage, setStage] = useState<Stage>("start");
  const [answers, setAnswers] = useState<Response[]>([]);
  const [locale, setLocale] = useState<keyof typeof reports>("zh-Hans");
  const dialog = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const { focus, path, marks, observation, outcome } = review(answers);
  const copy = reports[locale];
  const start = stage === "start";
  const parent = stage === "parent";
  useEffect(() => {
    if (!start) main.current?.focus();
    window.scrollTo(0, 0);
  }, [stage, answers, start]);
  function reset() {
    setAnswers([]);
    setStage("start");
    setLocale("zh-Hans");
  }
  function submit(value: Response) {
    setAnswers([...answers, value]);
    if (stage === "check") setStage("result");
    else if (answers.length === 2) setStage("example");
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
        <p>Refreshing clears your answers.</p>
      </dialog>
      <div className="centre">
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
                  Explore discounts and sale prices with three quick questions
                  and a personalised challenge.
                </p>
                <div className="facts">
                  <span>
                    <Clock3 />5 min
                  </span>
                  <span>
                    <ClipboardList />3 questions + 1 check
                  </span>
                </div>
                <button className="primary" onClick={() => setStage("quiz")}>
                  Start lesson <ArrowRight />
                </button>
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
                  ? "Question " + (answers.length + 1) + " of 3"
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
                      (stage === "quiz"
                        ? answers.length
                        : stage === "example"
                          ? 3
                          : 4)
                        ? "on"
                        : ""
                    }
                  />
                ))}
              </div>
            </div>
          )}
          {(stage === "quiz" || stage === "check") && (
            <Question
              key={answers.length}
              item={stage === "quiz" ? quiz[answers.length] : path.check}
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
              <button className="primary" onClick={() => setStage("check")}>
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
          {parent && (
            <>
              <div className="flex flex-wrap gap-2">
                {(Object.keys(reports) as (keyof typeof reports)[]).map(
                  (l, i) => (
                    <button
                      className="choice"
                      aria-pressed={locale === l}
                      lang={l}
                      key={l}
                      onClick={() => setLocale(l)}
                    >
                      {["简体中文", "繁體中文", "English"][i]}
                    </button>
                  ),
                )}
              </div>
              <h1 className="mt-6">{copy.title}</h1>
              <dl>
                {[
                  [
                    copy.strength,
                    copy.skills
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
                <button onClick={reset}>{copy.reset}</button>
              </div>
            </>
          )}
        </main>
        <footer>
          <ShieldCheck size={17} />
          {parent && locale !== "en-AU"
            ? locale === "zh-Hans"
              ? "仅在本页保留答案，刷新后清除。"
              : "僅在本頁保留答案，重新整理後清除。"
            : "Answers stay on this page. Refreshing clears them."}
        </footer>
      </div>
    </div>
  );
}
