import { useReducer } from "react";
import { LanguageProvider } from "../../i18n/Language";
import { move, start } from "../../learning/pilot";
import { Session } from "./Session";
import { WorkProvider } from "./work";
import type { World } from "./world";
import s from "./exercise.module.css";

const meta = { title: "Learner/Shared flow" };
export default meta;
const question = move(start(), "choose");
const invite = move(move(question, { answer: 30 }), "later");
const review = move(move(move(invite, "accept"), { answer: 12 }), "review");
const sample: World = {
  className: "sample",
  primary: s.primary,
  kicker: s.kicker,
  cue: s.cue,
};
function Example({
  initial = question,
  world,
}: {
  initial?: typeof question;
  world?: World;
}) {
  const [state, send] = useReducer(move, initial);
  return (
    <div
      className={s.surface + " " + (world?.className ?? "")}
      style={
        world ? ({ "--accent": "#50428b" } as React.CSSProperties) : undefined
      }
    >
      <WorkProvider lifetime={state.scene + state.task}>
        <Session world={world} state={state} send={send} />
      </WorkProvider>
    </div>
  );
}
export const Plain = () => <Example />;
export const WithoutArtwork = () => <Example world={sample} />;
export const Hint = () => <Example initial={move(question, "hint")} />;
export const LaterCheck = () => <Example initial={invite} />;
export const Traditional = () => (
  <LanguageProvider initial="zh-Hant">
    <Example initial={review} />
  </LanguageProvider>
);
export const Withdrawn = () => (
  <Example initial={move(move(review, "approve"), "private")} />
);
