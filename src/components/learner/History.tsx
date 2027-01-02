import { useText } from "../../i18n/Language";
import type { Entry } from "../../learning/history";
import { countParts } from "../../content/ratios/spine";
import { Disclosure } from "../ui/Disclosure";
import s from "./daily.module.css";

export type HistoryProps = {
  entries: Entry[] | null;
  failed: boolean;
  save: (enabled: boolean) => void;
};
export function History({ entries, failed, save }: HistoryProps) {
  const tr = useText();
  return (
    <Disclosure title={tr("Practice history")} className={s.history}>
      <p>
        {tr(
          "Anyone using this browser can see saved answers, hints and retries for the last 14 sets. Drawings stay private.",
        )}
      </p>
      {failed && (
        <p role="alert">{tr("History unavailable. Check browser storage.")}</p>
      )}
      {
        <button
          className={s.primary}
          onClick={() => save(!failed && entries === null)}
        >
          {!failed && entries === null
            ? tr("Save future answers on this device")
            : tr("Stop saving and delete answer history")}
        </button>
      }
      {entries?.map(({ date, replay, items }, n) => (
        <Disclosure key={n} title={date + (replay ? " · " + tr("Replay") : "")}>
          {items.map(({ id, skill, attempts }, i) => (
            <div key={id}>
              <strong>
                {i + 1}.{" "}
                {skill === countParts
                  ? tr("Count equal parts")
                  : tr("Choose the requested share")}
              </strong>
              {attempts.map(({ retry, response, outcome, hint }, k) => (
                <p key={k}>
                  {[
                    retry ? tr("Retry") : tr("First try"),
                    response,
                    outcome === "skip"
                      ? tr("Skipped question")
                      : outcome === "correct"
                        ? tr("Correct answer")
                        : tr("Incorrect answer"),
                    hint ? tr("With a hint") : tr("No hint used"),
                  ]
                    .filter((v) => v !== null)
                    .join(" · ")}
                </p>
              ))}
            </div>
          ))}
        </Disclosure>
      ))}
    </Disclosure>
  );
}
