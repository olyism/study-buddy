import { matches, split, type Split } from "../../learning/ratio";
import { WorkProvider } from "./work";
import { useState, useRef, useEffect } from "react";
import type { PlainMessage } from "../../i18n/messages";
import { Exercise } from "./Exercise";
import { useText } from "../../i18n/Language";
import s from "./exercise.module.css";

type Track = Split & {
  title: PlainMessage;
  question: PlainMessage;
  ask: PlainMessage;
  unit: PlainMessage;
};
export function Encore({
  tracks,
  finish,
}: {
  tracks: readonly [Track, ...Track[]];
  finish: () => void;
}) {
  const [index, next] = useState(0);
  const [result, answer] = useState<number | null>();
  const [hint, reveal] = useState(false);
  const track = tracks[index];
  const { count, share, wanted, key } = split(track);
  const tr = useText();
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const title = root.current?.querySelector("h1");
    if (title) {
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [index, result]);
  const progress = tr("Bonus track {step} / {total} · Private practice", {
    step: index + 1,
    total: tracks.length,
  });
  return (
    <div ref={root}>
      {result === undefined ? (
        <WorkProvider key={index}>
          <Exercise
            key={index}
            progress={progress}
            title={tr(track.title)}
            prompt={tr(track.question)}
            ask={tr(track.ask)}
            unit={tr(track.unit)}
            hinted={hint}
            requestHint={() => reveal(true)}
            hint={tr(
              "How many equal shares are there altogether? Try adding {parts}.",
              { parts: track.parts.join(" + ") },
            )}
            skip={tr("Show method")}
            submit={answer}
          />
        </WorkProvider>
      ) : (
        <div className={s.solution}>
          <span className={s.kicker}>{progress}</span>
          <h1>{tr(track.title)}</h1>
          <p>{tr(track.question)}</p>
          <div role="status" className={s.cue}>
            <b>
              {matches(track, result)
                ? tr("That’s right!")
                : result === null
                  ? tr("Here’s one way to split it.")
                  : tr("You tried {answer}. Let’s check the shares.", {
                      answer: result,
                    })}
            </b>
            <div>
              {tr("{parts} = {count} equal shares.", {
                parts: track.parts.join(" + "),
                count,
              })}
            </div>
            <div>
              {tr("{total} ÷ {count} = {share} in each share.", {
                total: track.total,
                count,
                share,
              })}
            </div>
            <div>
              {tr("{wanted} × {share} = {answer} {unit}.", {
                wanted,
                share,
                answer: key,
                unit: tr(track.unit),
              })}
            </div>
          </div>
          <button
            className={s.primary}
            onClick={() => {
              if (index + 1 === tracks.length) return finish();
              next(index + 1);
              answer(undefined);
              reveal(false);
            }}
          >
            {index + 1 === tracks.length ? tr("View poster") : tr("Next track")}
          </button>
        </div>
      )}
    </div>
  );
}
