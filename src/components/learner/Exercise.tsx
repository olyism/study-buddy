import { answerPattern, parseAnswer } from "../../learning/ratio";
import { useWork } from "./work";
import { useState, type ReactNode } from "react";
import { ArrowRight, Conversation } from "../ui/icons";
import { useText } from "../../i18n/Language";
import { Working } from "./Working";
import s from "./exercise.module.css";

type ExerciseProps = {
  plain?: boolean;
  progress: string;
  title: string;
  prompt: string;
  ask: string;
  unit: string;
  hint: ReactNode;
  hinted: boolean;
  requestHint: () => void;
  skip: string;
  submit: (value: number | null) => void;
};

export function Exercise({
  plain,
  progress,
  title,
  prompt,
  ask,
  unit,
  hint,
  hinted,
  requestHint,
  skip,
  submit,
}: ExerciseProps) {
  const tr = useText();
  const [collapsed, collapse] = useState(false);
  const { answer, setAnswer } = useWork();
  const open = hinted && !collapsed;
  return (
    <form
      className={s.exercise}
      lang={tr.locale}
      onSubmit={(e) => {
        e.preventDefault();
        const value = parseAnswer(answer);
        if (value !== undefined) submit(value);
      }}
    >
      <div className={s.problem}>
        <div>
          <span className={s.kicker}>{progress}</span>
          <h1>{title}</h1>
          <p>{prompt}</p>
          <label htmlFor="club-answer">{ask}</label>
        </div>
        <button
          type="button"
          className={s.mentor}
          aria-expanded={open}
          aria-controls="exercise-hint"
          onClick={() => {
            if (!hinted) requestHint();
            collapse(open);
          }}
        >
          <span className={s.avatar} aria-hidden>
            <Conversation width={18} />
          </span>
          {open ? tr("Hide hint") : plain ? tr("Hint") : tr("Get a hint")}
        </button>
      </div>
      <div id="exercise-hint" role="status" hidden={!open} className={s.reply}>
        {open && hint}
      </div>
      <Working />
      <div className={s.submit}>
        <div className={s.answer}>
          <input
            id="club-answer"
            aria-describedby="units"
            name="answer"
            required
            value={answer}
            aria-label={plain ? tr("Your answer") : undefined}
            onChange={(e) => setAnswer(e.target.value)}
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            onInvalid={(e) =>
              e.currentTarget.setCustomValidity(
                e.currentTarget.validity.valueMissing
                  ? tr("Enter your answer.")
                  : tr("Enter a positive number or zero"),
              )
            }
            inputMode="decimal"
            maxLength={9}
            pattern={answerPattern}
            placeholder={tr("Your answer")}
            title={tr("Enter a positive number or zero")}
          />
          <span id="units">{unit}</span>
        </div>
        <button type="button" onClick={() => submit(null)}>
          {skip}
        </button>
        <button className={s.primary}>
          {tr("Check answer")} <ArrowRight width={20} />
        </button>
      </div>
    </form>
  );
}
