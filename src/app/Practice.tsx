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
        <h1>Make it yours</h1>
        <p>Pick a buddy and a weekly goal. You can change these any time.</p>
        {(
          [
            ["avatar", "Your buddy", avatars],
            ["year", "School year", [7, 8]],
            ["interest", "Favourite activity", Object.keys(interests)],
            ["goal", "Sessions each week", [1, 2, 3, 5, 7]],
          ] as const
        ).map(([field, label, options]) => (
          <fieldset key={field}>
            <legend>{label}</legend>
            <Choices<string | number>
              label={label}
              variant="profile"
              options={options}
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
            Save profile
          </button>
          <button onClick={home}>Cancel</button>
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
              ? p.avatar + " Year " + p.year + " · " + p.interest
              : "Set up my profile"}
            <Settings2 size={17} />
          </button>
          <h1>
            {r
              ? done
                ? "See your"
                : "Pick up your"
              : diagnostic
                ? "Find your"
                : "Today’s"}
            <br />
            <span>
              {r
                ? done
                  ? "results"
                  : "practice"
                : diagnostic
                  ? "starting point"
                  : "practice"}
            </span>
          </h1>
          <p>
            {r
              ? r.mode + " · " + r.marks.length + " of " + size(r) + " answered"
              : diagnostic
                ? "Try one question from each maths topic to build your Year 7–8 skill map."
                : "Start with " +
                  next.toLowerCase() +
                  ". Your next five questions adapt as you go."}
          </p>
          <div className="actions">
            <button
              className="primary"
              disabled={!ready}
              onClick={() => launch(diagnostic ? "Diagnostic" : "Daily")}
            >
              {r
                ? done
                  ? "Review answers"
                  : "Resume practice"
                : diagnostic
                  ? "Take starting check"
                  : "Start daily practice"}
              <ArrowRight />
            </button>
            <strong>5–10 min</strong>
          </div>
          {p && (
            <div className="goal">
              <progress
                aria-label="Sessions completed this week"
                value={completed}
                max={p.goal}
              />
              {completed} / {p.goal} sessions this week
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
          Weekly report
        </button>
        <button onClick={() => go("homework")}>
          <Camera size={20} />
          Homework
        </button>
        {!r && (
          <button
            disabled={!ready}
            onClick={() => launch(diagnostic ? "Daily" : "Diagnostic")}
          >
            {diagnostic ? "Start daily practice" : "Repeat starting check"}
          </button>
        )}
      </nav>
      <section className="map">
        <h2>Skill map</h2>
        <p>
          {r
            ? "Finish your current practice to choose another topic."
            : "Recommended next · " + next}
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
                {s.topic}
                <small>
                  {["New", "Needs practice", "Building", "Strong"][s.level]}
                  {s.total ? " · " + s.hits + "/" + s.total : ""}
                </small>
              </span>
              <ArrowRight size={17} />
            </button>
          ))}
        </div>
        <small>Based on up to five recent independent answers per topic.</small>
        <div className="lesson">
          <div>
            <b>Percentages in practice</b>
            <p>
              {resume
                ? count + " of 4 questions submitted."
                : delayed
                  ? "A memory check is ready."
                  : "Explore discounts with a worked example."}
            </p>
          </div>
          <button className="choice" disabled={!ready} onClick={lesson}>
            {resume ? "Resume lesson" : "Start lesson"}
          </button>
        </div>
      </section>
    </>
  );
}
function Exercise({ h, save, home }: Props) {
  const r = h.active!;
  const [feedback, setFeedback] = useState(false);
  useEffect(() => {
    document.querySelector<HTMLElement>("#practice h1")?.focus();
  }, [feedback, r.marks.length]);
  const [invalid, setInvalid] = useState(false);
  const today = sydneyDate();
  const total = size(r);
  const last = r.marks.at(-1);
  if (r.marks.length === total)
    return (
      <>
        <h1 tabIndex={-1}>
          {r.mode === "Diagnostic"
            ? "Your starting point"
            : "Practice complete"}
        </h1>
        <p>
          {r.marks.filter((m) => m.correct).length} of {total} correct · Next
          up, {recommend(h, today).toLowerCase()}
        </p>
        {r.marks.map((m, i) => (
          <Disclosure
            className="review"
            key={i}
            defaultOpen={i === total - 1}
            title={`${m.topic} · ${m.correct ? "Correct" : m.skip ? "Skipped" : "Review"}`}
          >
            {m.question}
            <p>
              Your answer was {m.answer ?? "skipped"}. {m.solution}
            </p>
          </Disclosure>
        ))}
        <button
          className="primary mt-6"
          onClick={() => {
            save({ ...h, active: undefined, rounds: [...(h.rounds ?? []), r] });
            home();
          }}
        >
          Finish session
        </button>
      </>
    );
  const q = question(h, today);
  return (
    <>
      <div className="progress">
        {r.mode} · {r.marks.length + (feedback ? 0 : 1)} of {total}
      </div>
      {feedback && last ? (
        <>
          <h1 tabIndex={-1}>
            {last.correct ? "You got it!" : "Let’s work it out"}
          </h1>
          <p>{last.question}</p>
          <div className="note">{last.solution}</div>
          <button className="primary" onClick={() => setFeedback(false)}>
            Next question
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
            Your answer
            <span className="number">
              <input
                inputMode="decimal"
                name="answer"
                aria-invalid={invalid}
                aria-describedby={invalid ? "practice-error" : undefined}
                onChange={() => setInvalid(false)}
                autoComplete="off"
                placeholder="Enter a number"
              />
            </span>
          </label>
          {invalid && (
            <p id="practice-error" role="alert">
              Use a number such as 5 or 2.75.
            </p>
          )}
          <div className="actions">
            <button className="primary">Submit answer</button>
            <button type="button" onClick={() => answer(null)}>
              I’m not sure
            </button>
          </div>
        </form>
      )}
      <button className="mt-4" onClick={home}>
        Pause practice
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
