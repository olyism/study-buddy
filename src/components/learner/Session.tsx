import { CheckOption } from "../ui/Choices";
import { useText } from "../../i18n/Language";
import {
  draft,
  move,
  observed,
  result,
  start,
  supported,
} from "../../learning/pilot";
import { lesson, tasks, type Item } from "../../content/ratios";
import { split } from "../../learning/ratio";
import { Exercise } from "./Exercise";
import { plain, type World } from "./world";
import s from "./exercise.module.css";

type Props = {
  state: ReturnType<typeof start>;
  send: (event: Parameters<typeof move>[1]) => void;
  world?: World;
  preview?: boolean;
  privateChoice?: boolean;
  onPrivate?: () => void;
};
export function Invitation({
  send,
  world = plain,
}: Pick<Props, "send" | "world">) {
  const tr = useText();
  return (
    <>
      <button className={world.primary} onClick={() => send("choose")}>
        {tr("Start question")}
      </button>
      <button className={world.secondary} onClick={() => send("pass")}>
        {tr("Pass")}
      </button>
    </>
  );
}

export function Question({
  item,
  step,
  hinted,
  send,
  classic = false,
}: {
  item: Item;
  step: number;
  hinted: boolean;
  send: Props["send"];
  classic?: boolean;
}) {
  const tr = useText();
  return (
    <Exercise
      plain={classic}
      progress={tr("Ratios · {step} / 02", {
        step: String(step).padStart(2, "0"),
      })}
      title={tr(item.heading)}
      prompt={tr(item.question)}
      ask={tr(item.title)}
      unit={tr(item.unit)}
      hinted={hinted}
      requestHint={() => send("hint")}
      hint={
        <>
          <strong>{tr(item.hint)}</strong>
          <div className={s.bar} aria-hidden>
            {Array.from({ length: split(item).count }, (_, i) => (
              <i key={i} data-first={i < item.parts[0]} />
            ))}
          </div>
          <span>{tr(item.shares)}</span>
        </>
      }
      skip={tr("I’m unsure")}
      submit={(answer) => send({ answer })}
    />
  );
}

export function Session({
  state,
  send,
  world = plain,
  preview,
  privateChoice,
  onPrivate,
}: Props) {
  const tr = useText();
  const { scene, task, approval, attempts } = state;
  const first = task === lesson.order[0];
  if (!supported(state))
    return (
      <>
        <h1>{tr("This question version is unavailable.")}</h1>
        <p role="alert">
          {tr("Your work is saved. Ask an adult to restore the lesson.")}
        </p>
        {approval && (
          <button onClick={() => send("private")}>
            {tr("Withdraw sharing")}
          </button>
        )}
      </>
    );
  switch (scene) {
    case "choose":
      return <Invitation send={send} world={world} />;
    case "question":
      return (
        <Question
          item={tasks[task]}
          step={lesson.order.indexOf(task) + 1}
          hinted={state.hint}
          send={send}
          classic={world.hintLabel !== "Get a hint"}
        />
      );
    case "result": {
      const outcome = result(state);
      if (!outcome)
        return (
          <p role="alert">{tr("This question version is unavailable.")}</p>
        );
      const { item, correct, last } = outcome;
      return (
        <>
          <span className={world.kicker}>
            {last.response === null
              ? tr("Skipped")
              : last.hint
                ? tr("With a hint")
                : tr("No hint used")}
          </span>
          <h1>
            {correct
              ? tr("That’s right!")
              : last.response === null
                ? tr("Take your time")
                : tr("Want another try?")}
          </h1>
          <p>
            {correct
              ? tr(item.working)
              : last.response === null
                ? tr("You can try again or move on.")
                : tr(
                    "{answer} {unit} doesn’t match the split. Try again or move on.",
                    { answer: last.response, unit: tr(item.unit) },
                  )}
          </p>
          {!correct && (
            <button className={world.primary} onClick={() => send("retry")}>
              {tr("Try again")}
            </button>
          )}
          <button
            className={correct ? world.primary : world.secondary}
            onClick={() => send(first ? "later" : "review")}
          >
            {first
              ? tr(world.next ?? "Demo · Four days later")
              : preview
                ? tr(world.finish ?? "Finish")
                : tr(
                    world.review ??
                      (attempts.some((a) => a.response !== null)
                        ? "Review note"
                        : "Finish"),
                  )}
          </button>
        </>
      );
    }
    case "invite":
      return (
        <>
          <span className={world.kicker}>{tr("Demo · Four days later")}</span>
          <h1>{tr("Time for rehearsal?")}</h1>
          <p>
            {tr(
              world.invite ??
                "Your tutor has a new question for you. It’s up to you whether to try it.",
            )}
          </p>
          <button className={world.primary} onClick={() => send("accept")}>
            {tr("Give it a go")}
          </button>
          <button className={world.secondary} onClick={() => send("pass")}>
            {tr("Finish here")}
          </button>
        </>
      );
    case "review": {
      if (preview) return null;
      const note = draft(state, tr);
      return (
        <>
          <h1>{tr("Your parent note")}</h1>
          <p>{tr("Choose what to share. Changing a detail stops sharing.")}</p>
          <div
            role="group"
            aria-label={tr("Details to share")}
            className="flex flex-wrap gap-x-5 gap-y-1.5"
          >
            {lesson.order.map(
              (t) =>
                observed(state, t) && (
                  <CheckOption
                    key={t}
                    label={tr(tasks[t].label)}
                    checked={state.include[t]}
                    onChange={() => send({ toggle: t })}
                  />
                ),
            )}
          </div>
          <div className={world.cue} aria-live="polite">
            {note ?? tr("Nothing selected.")}
          </div>
          <p role="status">
            {approval
              ? tr("You shared this note.")
              : privateChoice
                ? tr("Private. Your parent can’t open this note.")
                : tr("Private. Your parent can’t see this note.")}
          </p>
          {note && !approval && (
            <button className={world.primary} onClick={() => send("approve")}>
              {tr("Share this note")}
            </button>
          )}
          <button
            className={world.secondary}
            onClick={() => {
              send("private");
              if (!approval) onPrivate?.();
            }}
          >
            {approval ? tr("Withdraw sharing") : tr("Keep private")}
          </button>
        </>
      );
    }
    case "done":
      return (
        <>
          <h1>{tr("All done for today.")}</h1>
          <p>{tr("Nothing was shared.")}</p>
        </>
      );
  }
}
