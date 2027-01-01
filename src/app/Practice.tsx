import { useText } from "../i18n/Language";
import { Disclosure } from "../components/ui/Disclosure";
import { Choices } from "../components/ui/Choices";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Camera,
  ChartNoAxesCombined,
  Settings2,
} from "lucide-react";
import { type History, sydneyDate } from "../learning/practice";
import {
  type Round,
  avatars,
  interests,
  defaultProfile,
  evidence,
  skills,
  recommend,
  week,
  question,
  review,
  submit,
  size,
} from "../learning/study";
import Buddy from "./Buddy";
import { Homework } from "./Assistant";

type Props = { h: History; save: (h: History) => void; home: () => void };
export type View = "start" | "profile" | "round" | "homework";
export function Dashboard({
  h,
  save,
  home,
  view,
  go,
  ready,
  lesson,
  report,
  resume,
  delayed,
  count,
}: Props & {
  view: View;
  go: (s: View) => void;
  ready: boolean;
  lesson: () => void;
  report: () => void;
  resume: boolean;
  delayed: boolean;
  count: number;
}) {
  const tr = useText();
  const today = sydneyDate();
  const [draft, setDraft] = useState(h.profile ?? defaultProfile);
  const p = h.profile;
  const r = h.active;
  function launch(mode: Round["mode"]) {
    if (!r) save({ ...h, active: { started: today, mode, marks: [] } });
    go("round");
  }
  if (view === "homework") return <Homework profile={p} home={home} />;
  if (view === "round" && r) return <Exercise h={h} home={home} save={save} />;
  if (view === "profile")
    return (
      <>
        <h1>{tr("Make it yours")}</h1>
        <p>
          {tr("Pick a buddy and a weekly goal. You can change these any time.")}
        </p>
        {(
          [
            ["avatar", tr("Your buddy"), avatars],
            ["year", tr("School year"), [7, 8]],
            ["interest", tr("Favourite activity"), Object.keys(interests)],
            ["goal", tr("Sessions each week"), [1, 2, 3, 5, 7]],
          ] as const
        ).map(([field, label, options]) => (
          <fieldset key={field}>
            <legend>{label}</legend>
            <Choices<string | number>
              label={label}
              variant="profile"
              options={options}
              format={(v) => tr.content(String(v))}
              value={draft[field]}
              onChange={(value) => setDraft({ ...draft, [field]: value })}
            />
          </fieldset>
        ))}
        <div className="actions">
          <button
            className="primary"
            onClick={() => {
              save({ ...h, profile: draft });
              home();
            }}
          >
            {tr("Save profile")}
          </button>
          <button onClick={home}>{tr("Cancel")}</button>
        </div>
      </>
    );
  const next = recommend(h, today);
  const diagnostic = !h.rounds?.some((x) => x.mode === "Diagnostic");
  const completed = week(h, today).completed;
  const done = r && r.marks.length === size(r);
  return (
    <>
      <section className="welcome hero">
        <div className="intro">
          <button
            className="badge"
            disabled={!ready}
            onClick={() => go("profile")}
          >
            {p
              ? p.avatar +
                " " +
                tr("Year {year}", { year: p.year }) +
                " · " +
                tr(p.interest)
              : tr("Set up my profile")}
            <Settings2 size={17} />
          </button>
          <h1>
            {r
              ? done
                ? tr("See your")
                : tr("Pick up your")
              : diagnostic
                ? tr("Find your")
                : tr("Today’s")}
            <br />
            <span>
              {r
                ? done
                  ? tr("results")
                  : tr("practice")
                : diagnostic
                  ? tr("starting point")
                  : tr("practice")}
            </span>
          </h1>
          <p>
            {r
              ? tr(r.mode) +
                " · " +
                tr("{count} of {total} answered", {
                  count: r.marks.length,
                  total: size(r),
                })
              : diagnostic
                ? tr(
                    "Try one question from each maths topic to build your Year 7–8 skill map.",
                  )
                : tr(
                    "Start with {topic}. Your next five questions adapt as you go.",
                    { topic: tr(next).toLowerCase() },
                  )}
          </p>
          <div className="actions">
            <button
              className="primary"
              disabled={!ready}
              onClick={() => launch(diagnostic ? "Diagnostic" : "Daily")}
            >
              {r
                ? done
                  ? tr("Review answers")
                  : tr("Resume practice")
                : diagnostic
                  ? tr("Take starting check")
                  : tr("Start daily practice")}
              <ArrowRight />
            </button>
            <strong>{tr("5–10 min")}</strong>
          </div>
          {p && (
            <div className="goal">
              <progress
                aria-label={tr("Sessions completed this week")}
                value={completed}
                max={p.goal}
              />
              {tr("{count} / {goal} sessions this week", {
                count: completed,
                goal: p.goal,
              })}
            </div>
          )}
        </div>
        <div className="art">
          <Buddy />
        </div>
      </section>
      <nav className="tools">
        <button disabled={!ready} onClick={report}>
          <ChartNoAxesCombined size={20} />
          {tr("Weekly report")}
        </button>
        <button onClick={() => go("homework")}>
          <Camera size={20} />
          {tr("Homework")}
        </button>
        {!r && (
          <button
            disabled={!ready}
            onClick={() => launch(diagnostic ? "Daily" : "Diagnostic")}
          >
            {diagnostic
              ? tr("Start daily practice")
              : tr("Repeat starting check")}
          </button>
        )}
      </nav>
      <section className="map">
        <h2>{tr("Skill map")}</h2>
        <p>
          {r
            ? tr("Finish your current practice to choose another topic.")
            : tr("Recommended next · {topic}", { topic: tr(next) })}
        </p>
        <div className="tiles">
          {skills(evidence(h)).map((s, i) => (
            <button
              key={s.topic}
              disabled={!ready || !!r}
              onClick={() => launch(s.topic)}
            >
              <span className="symbol">
                {["%", "½", ".5", "2∶3", "x", "△"][i]}
              </span>
              <span>
                {tr(s.topic)}
                <small>
                  {
                    [
                      tr("New"),
                      tr("Needs practice"),
                      tr("Building"),
                      tr("Strong"),
                    ][s.level]
                  }
                  {s.total ? " · " + s.hits + "/" + s.total : ""}
                </small>
              </span>
              <ArrowRight size={17} />
            </button>
          ))}
        </div>
        <small>
          {tr("Based on up to five recent independent answers per topic.")}
        </small>
        <div className="lesson">
          <div>
            <b>{tr("Percentages in practice")}</b>
            <p>
              {resume
                ? tr("{count} of 4 questions submitted.", { count })
                : delayed
                  ? tr("A memory check is ready.")
                  : tr("Explore discounts with a worked example.")}
            </p>
          </div>
          <button className="choice" disabled={!ready} onClick={lesson}>
            {resume ? tr("Resume lesson") : tr("Start lesson")}
          </button>
        </div>
      </section>
    </>
  );
}
function Exercise({ h, save, home }: Props) {
  const tr = useText();
  const r = h.active!;
  const [feedback, setFeedback] = useState(false);
  useEffect(() => {
    document.querySelector<HTMLElement>("#practice h1")?.focus();
  }, [feedback, r.marks.length]);
  const [invalid, setInvalid] = useState(false);
  const today = sydneyDate();
  const total = size(r);
  const previous = r.marks.at(-1);
  const last = previous && review(previous, tr);
  if (r.marks.length === total)
    return (
      <>
        <h1 tabIndex={-1}>
          {r.mode === "Diagnostic"
            ? tr("Your starting point")
            : tr("Practice complete")}
        </h1>
        <p>
          {tr("{correct} of {total} correct · Next up, {topic}", {
            correct: r.marks.filter((m) => m.correct).length,
            total,
            topic: tr(recommend(h, today)).toLowerCase(),
          })}
        </p>
        {r.marks.map((m, i) => {
          const item = review(m, tr);
          return (
            <Disclosure
              className="review"
              key={i}
              defaultOpen={i === total - 1}
              title={`${tr(m.topic)} · ${m.correct ? tr("Correct") : m.skip ? tr("Skipped") : tr("Review")}`}
            >
              {item.question}
              <p>
                {tr("Your answer was {answer}.", {
                  answer: m.answer ?? tr("skipped"),
                })}{" "}
                {item.solution}
              </p>
            </Disclosure>
          );
        })}
        <button
          className="primary mt-6"
          onClick={() => {
            save({ ...h, active: undefined, rounds: [...(h.rounds ?? []), r] });
            home();
          }}
        >
          {tr("Finish session")}
        </button>
      </>
    );
  const q = question(h, today, tr);
  return (
    <>
      <div className="progress">
        {tr(r.mode)} · {r.marks.length + (feedback ? 0 : 1)} {tr("of")} {total}
      </div>
      {feedback && last ? (
        <>
          <h1 tabIndex={-1}>
            {previous.correct ? tr("You got it!") : tr("Let’s work it out")}
          </h1>
          <p>{last.question}</p>
          <div className="note">{last.solution}</div>
          <button className="primary" onClick={() => setFeedback(false)}>
            {tr("Next question")}
          </button>
        </>
      ) : (
        <form
          key={r.marks.length}
          onSubmit={(e) => {
            e.preventDefault();
            const v = String(
              new FormData(e.currentTarget).get("answer"),
            ).trim();
            if (!/^(?:\d{1,7}(?:\.\d{1,2})?|\.\d{1,2})$/.test(v))
              return setInvalid(true);
            answer(Number(v));
          }}
        >
          <h1 tabIndex={-1}>{q.question}</h1>
          <label>
            {tr("Your answer")}
            <span className="number">
              <input
                inputMode="decimal"
                name="answer"
                aria-invalid={invalid}
                aria-describedby={invalid ? "practice-error" : undefined}
                onChange={() => setInvalid(false)}
                autoComplete="off"
                placeholder={tr("Enter a number")}
              />
            </span>
          </label>
          {invalid && (
            <p id="practice-error" role="alert">
              {tr("Use a number such as 5 or 2.75.")}
            </p>
          )}
          <div className="actions">
            <button className="primary">{tr("Submit answer")}</button>
            <button type="button" onClick={() => answer(null)}>
              {tr("I’m not sure")}
            </button>
          </div>
        </form>
      )}
      <button className="mt-4" onClick={home}>
        {tr("Pause practice")}
      </button>
    </>
  );
  function answer(value: number | null) {
    save(submit(h, today, value));
    setFeedback(r.mode !== "Diagnostic");
    setInvalid(false);
    window.scrollTo(0, 0);
  }
}
