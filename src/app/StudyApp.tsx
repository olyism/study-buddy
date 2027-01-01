"use client";
import { useText, useLanguage } from "../i18n/Language";
import { LanguageSelector } from "../components/ui/LanguageSelector";

import { Modal } from "../components/ui/Modal";
import { FocusScope } from "@radix-ui/react-focus-scope";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { useState, useRef, useEffect, useSyncExternalStore } from "react";
import {
  PencilLine,
  ArrowRight,
  BookOpen,
  CircleHelp,
  ShieldCheck,
  RotateCcw,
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
import { Dashboard, type View } from "./Practice";

import { BoardEditor } from "./working/Board";
import Gallery from "./working/Gallery";
import { blank, hasWork } from "./working/model";
import { useWorking } from "./working/useWorking";
import "./working/working.css";

const narrow = "(max-width:760px)";
function watchScreen(update: () => void) {
  const media = window.matchMedia(narrow);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function Question({
  item,
  submit,
}: {
  item: Item;
  submit: (response: Response) => void;
}) {
  const tr = useText();
  const [error, setError] = useState<number>();
  const invalidNumber = error === -1;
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
        const missing = choices.indexOf(-1);
        if (missing !== -1) {
          setError(missing);
          event.currentTarget
            .querySelectorAll('[role="radiogroup"]')
            [missing]?.querySelector<HTMLElement>('[role="radio"]')
            ?.focus();
          return;
        }
        if (!/^\d{1,7}(\.\d{1,2})?$/.test(value)) {
          setError(-1);
          event.currentTarget
            .querySelector<HTMLInputElement>("input[name=value]")
            ?.focus();
          return;
        }
        send({ choices, value: Number(value) });
      }}
    >
      <h1>{tr.content(item.prompt)}</h1>
      {item.groups?.map(({ label, options }, i) => (
        <fieldset key={i}>
          <legend>{tr.content(label)}</legend>
          <RadioGroup.Root
            aria-label={tr.content(label)}
            aria-required="true"
            aria-invalid={error === i}
            aria-describedby={error === i ? "question-error" : undefined}
            onValueChange={() => setError(undefined)}
            name={"g" + i}
            className="flex flex-wrap gap-2"
          >
            {options.map((option, j) => (
              <RadioGroup.Item
                key={option}
                value={String(j)}
                className="choice"
              >
                <RadioGroup.Indicator aria-hidden>✓</RadioGroup.Indicator>
                {tr.content(option)}
              </RadioGroup.Item>
            ))}
          </RadioGroup.Root>
        </fieldset>
      ))}
      <label className="block">
        {tr("Your answer")}
        <span className="number">
          {!item.unit && "$"}
          <input
            inputMode="decimal"
            name="value"
            placeholder={tr("Enter a number")}
            autoComplete="off"
            aria-label={tr("Your answer")}
            aria-invalid={invalidNumber}
            onChange={() => {
              if (invalidNumber) setError(undefined);
            }}
            aria-describedby={invalidNumber ? "question-error" : undefined}
          />
          {item.unit && tr.content(item.unit)}
        </span>
      </label>
      {error !== undefined && (
        <p id="question-error" className="text-red-800" role="alert">
          {invalidNumber
            ? tr("Enter a number such as 25 or 12.50.")
            : tr("Choose an option for each step first.")}
        </p>
      )}
      <div className="actions">
        <button className="primary">
          {tr("Continue")} <ArrowRight />
        </button>
        <button type="button" onClick={() => send(null)}>
          {tr("I’m not sure")}
        </button>
      </div>
    </form>
  );
}

type Stage =
  View | "quiz" | "example" | "check" | "result" | "parent" | "weekly";
export default function Home() {
  const tr = useText();
  const [stage, setStage] = useState<Stage>("start");
  const { history, save, status, download, erase, eraseError } = useProgress();
  const session = history.sessions.at(-1);
  const count = session?.attempts.length ?? 0;
  const resume = !!session && count < 4;
  const book = useWorking();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const mobile = useSyncExternalStore(
    watchScreen,
    () => window.matchMedia(narrow).matches,
    () => false,
  );
  const asking = stage === "quiz" || stage === "check";
  const id = session?.id + "/" + count;
  const current = book.drafts[id] ??
    book.saved[id] ?? {
      board: blank,
      date: session?.date ?? "",
      prompt: session?.current.item.prompt ?? "",
    };
  function dismiss() {
    setOpen(false);
    requestAnimationFrame(() => toggle.current?.focus());
  }
  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => {
      // Check before Radix handles Escape and unmounts the topmost dialog.
      if (e.key === "Escape" && !document.querySelector(".modal")) dismiss();
    };
    window.addEventListener("keydown", escape, true);
    panel.current?.focus();
    return () => window.removeEventListener("keydown", escape, true);
  }, [open]);
  const ready = status !== "loading";
  const delayed = ready && !resume && due(history, sydneyDate()) !== undefined;

  const { locale, choose: setLocale } = useLanguage();

  const main = useRef<HTMLElement>(null);
  const { focus, path, marks, observation, outcome } = snapshot(history);
  const copy = reports[locale];
  const dashboard =
    stage === "start" ||
    stage === "profile" ||
    stage === "homework" ||
    stage === "round";
  const start = stage === "start";
  const parent = stage === "parent" || stage === "weekly";
  const t = labels[locale];
  const previousStage = useRef(stage);
  useEffect(() => {
    if (!start || previousStage.current !== stage)
      main.current?.focus({ preventScroll: true });
    previousStage.current = stage;
    window.scrollTo(0, 0);
  }, [stage, count, start]);
  function reset() {
    setOpen(false);
    setStage("start");
  }
  function launch() {
    if (!resume) book.discard();
    save(begin(history, sydneyDate()));
    setStage(count === 3 ? (session?.checking ? "check" : "example") : "quiz");
  }
  function submit(value: Response) {
    setOpen(false);
    if (hasWork(current.board)) book.edit(id, current);
    save(record(history, value, sydneyDate()));
    if (stage === "check") setStage("result");
    else if (count === 2) setStage("example");
  }
  return (
    <>
      <title>{tr("Maths practice · Study Buddy")}</title>
      <div
        className={open ? "shell with-board" : "shell"}
        inert={open && mobile}
      >
        <a className="skip-link" href="#practice">
          {tr("Skip to practice")}
        </a>
        <header className="flex-wrap">
          <div className="brand">
            <span>
              <BookOpen size={26} strokeWidth={2.6} />
            </span>
            Study Buddy
          </div>
          <div className="ml-auto">
            <LanguageSelector />
          </div>
          <Modal
            closeLabel={tr("Close")}
            title={tr("How it works")}
            trigger={
              <button className="help">
                <CircleHelp size={19} />
                {tr("How it works")}
              </button>
            }
          >
            <ol className="list-decimal pl-5 space-y-3 my-5">
              <li>
                {tr(
                  "Set up your profile and try the starting check. Choose daily practice or a topic on the map. For the percentages lesson, try three questions on your own. You can choose “I’m not sure”.",
                )}
              </li>
              <li>{tr("See a worked example based on your answers.")}</li>
              <li>
                {tr(
                  "Try one new question and share the result with a parent on this device.",
                )}
              </li>
            </ol>
            <p>{t.privacy}</p>
            <p className="mt-3">
              {tr(
                "Open Working out to sketch or add notes. Save a board to keep it in this browser. Erasing progress also deletes saved boards.",
              )}
            </p>
          </Modal>
        </header>
        <div className="centre">
          {status === "temporary" && (
            <div className="warning" role="alert">
              {t.temporary} {eraseError && t.failed}
            </div>
          )}
          <main
            id="practice"
            tabIndex={-1}
            ref={main}
            className={start ? "dashboard" : ""}
            lang={locale}
          >
            {dashboard && (
              <Dashboard
                key={stage}
                view={stage}
                go={setStage}
                h={history}
                save={save}
                home={reset}
                ready={ready}
                lesson={launch}
                report={() => setStage("weekly")}
                resume={resume}
                delayed={delayed}
                count={count}
              />
            )}
            {start && <Gallery book={book} />}
            {!dashboard && !parent && (
              <div className="progress">
                <span>
                  {stage === "quiz"
                    ? tr("Question {number} of 3", { number: count + 1 })
                    : stage === "example"
                      ? tr("Worked example")
                      : stage === "check"
                        ? tr("Final check")
                        : tr("Lesson complete")}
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
              <div className="badge mb-4">{tr("Memory check")}</div>
            )}
            {asking && (
              <button
                className="board-toggle"
                ref={toggle}
                aria-controls="working-panel"
                aria-expanded={open}
                onClick={() => (open ? dismiss() : setOpen(true))}
              >
                <PencilLine size={18} />
                {tr("Working out")}
              </button>
            )}
            {asking && (
              <Question
                key={count}
                item={session!.current.item}
                submit={submit}
              />
            )}
            {stage === "example" && (
              <>
                <h1>{tr.content(path.title)}</h1>
                <p>{tr.content(path.example)}</p>
                <figure>
                  <div className="flex gap-1" aria-hidden>
                    {Array.from({ length: focus === 3 ? 12 : 10 }, (_, i) => (
                      <i key={i} className={i < path.parts ? "on" : ""} />
                    ))}
                  </div>
                  <figcaption>{tr.content(path.bar)}</figcaption>
                </figure>
                <button
                  className="primary"
                  onClick={() => {
                    save(replaceLast(history, { ...session!, checking: true }));
                    setStage("check");
                  }}
                >
                  {tr("Try a fresh question")} <ArrowRight />
                </button>
              </>
            )}
            {stage === "result" && (
              <>
                <h1>
                  {outcome === "correct"
                    ? tr("You got it!")
                    : outcome === "skipped"
                      ? tr("Here’s how it works")
                      : tr("Let’s work it through")}
                </h1>
                <p>{tr.content(path.check.prompt)}</p>
                <div className="note">{tr.content(path.solution)}</div>
                <p>{tr.content(path.next)}</p>
                <Gallery book={book} lesson={session?.id} />
                <div className="actions">
                  <button
                    className="primary"
                    onClick={() => setStage("parent")}
                  >
                    {tr("Parent view")} <ArrowRight />
                  </button>
                  <button onClick={reset}>
                    <RotateCcw size={18} />
                    {tr("Start again")}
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
                  book.erase();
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
                  <button
                    className="primary"
                    onClick={() => setStage("result")}
                  >
                    {copy.back}
                  </button>
                  <button onClick={() => setStage("weekly")}>{t.title}</button>
                  <button onClick={reset}>{copy.reset}</button>
                </div>
              </>
            )}
          </main>
          {!dashboard && !parent && stage !== "result" && (
            <button className="mt-5" onClick={reset}>
              {tr("Pause lesson")}
            </button>
          )}
          {book.error && !open && (
            <div role="alert">{tr.content(book.error)}</div>
          )}
          <footer lang={locale}>
            <ShieldCheck size={17} />
            {status === "temporary"
              ? t.temporary
              : start
                ? tr(
                    "Saved on this browser only. Anyone using this profile can see progress.",
                  )
                : t.saved}
          </footer>
        </div>
      </div>
      {asking && (
        <FocusScope
          asChild
          trapped={open && mobile}
          loop={open && mobile}
          onMountAutoFocus={(e) => e.preventDefault()}
          onUnmountAutoFocus={(e) => e.preventDefault()}
        >
          <div
            key={id}
            tabIndex={-1}
            id="working-panel"
            ref={panel}
            hidden={!open}
            role={mobile ? "dialog" : "complementary"}
            aria-modal={mobile ? true : undefined}
            aria-label={tr("Working out")}
            className="board-panel"
          >
            <BoardEditor
              work={current}
              change={(board) => book.edit(id, { ...current, board })}
              saved={book.saved[id]}
              save={() => book.save(id, current)}
              close={dismiss}
              error={tr.content(book.error)}
            />
          </div>
        </FocusScope>
      )}
    </>
  );
}
