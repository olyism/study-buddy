import { useEffect, useRef, useState } from "react";
import { calendar, dailySet, qualifies, type Try } from "../../learning/daily";
import { parseAnswer } from "../../learning/ratio";
import { explanation, type PracticeCopy } from "../../content/ratios/daily";
import { useText } from "../../i18n/Language";
import { LanguageSelector } from "../ui/LanguageSelector";
import {
  ArrowRight,
  Chart,
  Check,
  Clock,
  Collection,
  DeleteKey,
  Flame,
  Home,
  Lightbulb,
  Sparkles,
  X,
} from "../ui/icons";
import type { DailyWorld } from "./world";
import { History, type HistoryProps } from "./History";
import { Working } from "./Working";
import { WorkProvider, useWork } from "./work";
import s from "./daily.module.css";

export type DailyProps = {
  world: DailyWorld;
  copy: PracticeCopy;
  today: string;
  days: string[];
  temporary?: boolean;
  nextIndex?: number;
  complete: (index: number) => void;
  history?: HistoryProps & {
    finish: (index: number, replay: boolean, tries: Try[][]) => void;
  };
};
type Page = "Today" | "Progress" | "Collection" | "exercise" | "celebrate";
const tabs = [
  ["Today", Home],
  ["Progress", Chart],
  ["Collection", Collection],
] as const;
const prizes = [
  ["★", "Sunshine"],
  ["☾", "Moonlight"],
  ["♥", "Mint heart"],
  ["✦", "Starlight"],
  ["✿", "Blossom"],
  ["♫", "Melody"],
  ["☀", "Sunrise"],
] as const;
function dateText(day: string, locale: string, weekday: "long" | "short") {
  return new Date(day + "T12:00:00Z").toLocaleDateString(locale, {
    weekday,
    timeZone: "UTC",
  });
}

export function Daily(props: DailyProps) {
  const { days, today, world, temporary, complete } = props;
  const tr = useText();
  const { Companion } = world;
  const { week, streak, complete: done } = calendar(days, today);
  const [page, go] = useState<Page>("Today");
  const [run, setRun] = useState<number>();
  const [step, setStep] = useState(0);
  const [tries, record] = useState<Try[][]>([[], [], []]);
  const [feedback, show] = useState(false);
  const [help, hint] = useState(false);
  const [opened, reveal] = useState(false);
  const [review, setReview] = useState(false);
  const main = useRef<HTMLElement>(null);
  const attempts = tries[step],
    last = attempts.at(-1);
  const playing = page === "exercise";
  const item = dailySet(run ?? 0)[step];
  const copy = props.copy(tr, step, item.item);
  const correct = last?.response === item.key;
  const skipped = last?.response === null;
  const finish = step === 2;
  const sticker = prizes[(Math.max(days.length, 1) - 1) % prizes.length];
  useEffect(() => {
    main.current?.querySelector("h1")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [page, step, feedback]);
  function begin() {
    if (run === undefined) {
      setRun(props.nextIndex ?? (done ? days.length - 1 : days.length));
      setReview(done);
      record([[], [], []]);
      show(false);
      setStep(0);
      hint(false);
      reveal(false);
    }
    go("exercise");
  }
  function respond(response: number | null) {
    if (feedback) return;
    record(
      tries.map((a, i) => (i === step ? [...a, { response, hint: help }] : a)),
    );
    show(true);
  }
  function advance() {
    if (finish) {
      if (!qualifies(tries)) {
        setStep(0);
        hint(true);
        reveal(true);
        show(false);
        return;
      }
      if (run !== undefined) props.history?.finish(run, review || done, tries);
      if (!review && !done && run !== undefined) {
        complete(run);
        go("celebrate");
      } else go("Today");
      setRun(undefined);
    } else {
      setStep(step + 1);
      show(false);
      hint(false);
      reveal(false);
    }
  }
  const strip = (
    <div className={s.week}>
      {week.map((day) => (
        <div key={day} aria-current={day === today ? "date" : undefined}>
          {dateText(day, tr.locale, "short")}
          <span
            className={
              days.includes(day) ? s.tick : day === today ? s.now : s.empty
            }
          >
            {days.includes(day) && (
              <Check width={24} aria-label={tr("Practice complete")} />
            )}
          </span>
        </div>
      ))}
    </div>
  );
  const streakLabel =
    streak === 1
      ? tr("1-day streak")
      : tr("{count}-day streak", { count: streak });
  const home = page === "Today" || page === "celebrate";
  return (
    <WorkProvider lifetime={[run, step, feedback].join("-")}>
      <div className={[s.root, world.className].join(" ")} data-play={playing}>
        <header>
          {playing ? (
            <>
              <button onClick={() => go("Today")}>
                <X width={22} />
                {tr("Pause")}
              </button>
              <div className={s.bar} aria-hidden>
                {tries.map((_, i) => (
                  <i
                    key={i}
                    data-filled={i < step || (i === step && feedback)}
                    data-active={i === step}
                  />
                ))}
              </div>
              <strong>
                {tr("Question {number} of 3", { number: step + 1 })}
              </strong>
            </>
          ) : (
            <>
              <div className={s.brand}>
                <Sparkles width={29} />
                {world.name}
              </div>
              <button className={s.streak} onClick={() => go("Progress")}>
                <Flame width={25} />
                {streak ? streakLabel : tr("Start a streak")}
              </button>
            </>
          )}
          <LanguageSelector />
        </header>
        {temporary && (
          <p role="alert">{tr("Progress is only available in this tab.")}</p>
        )}
        <main ref={main} className={home ? s.home : playing ? s.play : s.other}>
          {home && (
            <>
              <div className={s.glass}>
                <div className={s.kicker}>
                  {dateText(today, tr.locale, "long")} ·{" "}
                  {page === "celebrate" ? tr("Practice complete") : tr("Maths")}
                </div>
                <h1 tabIndex={-1}>
                  {page === "celebrate"
                    ? streak === 1
                      ? tr("Day one complete!")
                      : tr("{count} days in a row!", { count: streak })
                    : run !== undefined
                      ? tr("Ready to carry on?")
                      : done
                        ? tr("All done for today")
                        : tr("Today’s practice")}
                </h1>
                <h2>{tr("Sharing in a ratio")}</h2>
                <p className={s.meta}>
                  <Clock width={22} />
                  {run !== undefined
                    ? tr("Question {number} of 3", { number: step + 1 })
                    : done
                      ? tr("3 questions complete")
                      : tr("3 questions · About 5 minutes")}
                </p>
                {strip}
                {page === "celebrate" && (
                  <p className={s.reward}>
                    <span aria-hidden>{sticker[0]}</span>
                    {tr("You earned a {sticker} sticker!", {
                      sticker: tr(sticker[1]),
                    })}
                  </p>
                )}
                <button
                  className={s.primary}
                  onClick={() =>
                    page === "celebrate"
                      ? go("Today")
                      : done && run === undefined
                        ? go("Progress")
                        : begin()
                  }
                >
                  {page === "celebrate"
                    ? tr("Done for today")
                    : run !== undefined
                      ? tr("Resume practice")
                      : done
                        ? tr("See my progress")
                        : tr("Start practice")}
                  <ArrowRight width={24} />
                </button>
                {done && page === "Today" && run === undefined && (
                  <button className={s.again} onClick={begin}>
                    {tr("Practise again")}
                  </button>
                )}
              </div>
              {Companion && (
                <div className={s.stage}>
                  <Companion />
                </div>
              )}
            </>
          )}
          {page === "Progress" && (
            <div className={s.glass}>
              <div className={s.kicker}>{tr("This week")}</div>
              <h1 tabIndex={-1}>{tr("My progress")}</h1>
              {strip}
              {week
                .filter((day) => day <= today)
                .map((day) => (
                  <div key={day} className={s.log}>
                    <strong>{dateText(day, tr.locale, "long")}</strong>
                    {days.includes(day) ? (
                      <span>
                        <Check width={23} />
                        {tr("Sharing in a ratio")}
                      </span>
                    ) : day === today ? (
                      <button onClick={begin}>
                        {run === undefined
                          ? tr("Start practice")
                          : tr("Resume practice")}
                      </button>
                    ) : (
                      "—"
                    )}
                  </div>
                ))}
              <p className={s.caption}>
                {tr(
                  "Practice days are saved on this device. Hints and mistakes count.",
                )}
              </p>
              {props.history && <History {...props.history} />}
            </div>
          )}
          {page === "Collection" && (
            <div className={s.glass}>
              <div className={s.kicker}>{world.name}</div>
              <h1 tabIndex={-1}>{tr("My collection")}</h1>
              <div className={s.cards}>
                {prizes
                  .slice(0, Math.min(days.length, 7))
                  .map(([symbol, name], i) => (
                    <div key={name}>
                      <b aria-hidden>{symbol}</b>
                      {tr(name)}
                      {days.length > i + 7
                        ? " × " + Math.ceil((days.length - i) / 7)
                        : ""}
                    </div>
                  ))}
              </div>
              <p className={s.caption}>
                {days.length
                  ? tr(
                      "Your stickers are yours to keep, even if you miss a day.",
                    )
                  : tr("Finish a practice set to earn your first sticker.")}
              </p>
            </div>
          )}
          {playing && (
            <div className={s.glass}>
              <div className={s.kicker}>
                {tr("Maths")} · {tr("Ratios")}
              </div>
              <h1 tabIndex={-1}>
                {feedback
                  ? correct
                    ? tr("That’s right!")
                    : skipped
                      ? tr("Here’s one way to split it.")
                      : tr("Want another try?")
                  : copy.title}
              </h1>
              {!feedback && (
                <button
                  className={s.helper}
                  aria-expanded={opened}
                  onClick={() => {
                    hint(true);
                    reveal(!opened);
                  }}
                >
                  <span aria-hidden>
                    {Companion ? null : <Lightbulb width={25} />}
                  </span>
                  {opened ? tr("Hide hint") : tr("Hint")}
                </button>
              )}
              <p className={s.prompt}>{copy.prompt}</p>
              {opened && !feedback && (
                <p role="status" className={s.cue}>
                  {copy.hint}
                </p>
              )}
              {feedback ? (
                <>
                  <div className={s.feedback}>
                    {(correct || skipped) && (
                      <Blocks
                        parts={item.item.parts}
                        value={
                          step
                            ? item.item.total /
                              item.item.parts.reduce((x, y) => x + y)
                            : undefined
                        }
                      />
                    )}
                    <p className={s.cue}>
                      {correct || skipped
                        ? explanation(tr, step, item.item, copy.unit)
                        : tr(
                            "{answer} {unit} doesn’t match the split. Try again or move on.",
                            { answer: last!.response!, unit: copy.unit },
                          )}
                    </p>
                  </div>
                  <div className={s.actions}>
                    {!correct ? (
                      <button
                        onClick={() => {
                          show(false);
                          if (skipped) hint(true);
                        }}
                      >
                        {tr("Try again")}
                      </button>
                    ) : (
                      <span>
                        {help ? tr("With a hint") : tr("No hint used")}
                      </span>
                    )}
                    <button className={s.primary} onClick={advance}>
                      {finish
                        ? !qualifies(tries)
                          ? tr("Try one with help")
                          : tr("Finish practice")
                        : tr("Next question")}
                      <ArrowRight width={22} />
                    </button>
                  </div>
                </>
              ) : (
                <Question
                  step={step}
                  options={item.options}
                  parts={item.item.parts}
                  unit={copy.unit}
                  respond={respond}
                />
              )}
            </div>
          )}
        </main>
        {!playing && (
          <nav>
            {tabs.map(([key, Icon]) => (
              <button
                key={key}
                aria-current={
                  (home ? "Today" : page) === key ? "page" : undefined
                }
                onClick={() => go(key)}
              >
                <Icon width={23} />
                {tr(key)}
              </button>
            ))}
          </nav>
        )}
      </div>
    </WorkProvider>
  );
}
function Blocks({
  parts,
  value,
}: {
  parts: readonly number[];
  value?: number;
}) {
  return (
    <div className={s.blocks} aria-hidden>
      {Array.from({ length: parts[0] + parts[1] }, (_, i) => (
        <b key={i} data-first={i < parts[0]}>
          {value}
        </b>
      ))}
    </div>
  );
}
function Question({
  step,
  options,
  parts,
  unit,
  respond,
}: {
  step: number;
  options: number[];
  parts: readonly number[];
  unit: string;
  respond: (v: number | null) => void;
}) {
  const tr = useText(),
    { answer, setAnswer } = useWork();
  const value = parseAnswer(answer);
  return (
    <>
      {!step ? (
        <Blocks parts={parts} />
      ) : (
        <div className={s.work}>
          <Working />
          {!options.length && (
            <div className={s.keys}>
              {["1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "0", ""].map(
                (k) => (
                  <button
                    key={k}
                    aria-label={k || tr("Delete digit")}
                    onClick={() =>
                      setAnswer((a) =>
                        !k
                          ? a.slice(0, -1)
                          : a.length < 9 && !(k === "." && a.includes("."))
                            ? a + k
                            : a,
                      )
                    }
                  >
                    {k || <DeleteKey width={26} />}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      )}
      {!!options.length && (
        <div className={s.choices}>
          {options.map((n) => (
            <button key={n} onClick={() => respond(n)}>
              {n}
            </button>
          ))}
        </div>
      )}
      <div className={s.actions}>
        {!options.length && (
          <label>
            <input
              aria-label={tr("Your answer")}
              inputMode="none"
              maxLength={9}
              value={answer}
              placeholder="—"
              onChange={(e) =>
                setAnswer(e.target.value.replace(/[^0-9.]/g, ""))
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" && value !== undefined) respond(value);
              }}
            />
            {unit}
          </label>
        )}
        <button onClick={() => respond(null)}>{tr("I’m unsure")}</button>
        {!options.length ? (
          <button
            className={s.primary}
            disabled={value === undefined}
            onClick={() => {
              if (value !== undefined) respond(value);
            }}
          >
            {tr("Check answer")}
            <ArrowRight width={22} />
          </button>
        ) : (
          <small>{tr("Tap an answer to continue")}</small>
        )}
      </div>
    </>
  );
}
