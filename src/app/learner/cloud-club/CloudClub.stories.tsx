import { encore } from "../../../content/cloud-club";
import { Encore } from "../../../components/learner/Encore";
import { Preview } from "./CloudClub";
import { move, start } from "../../../learning/pilot";
const meta = {
  title: "Learner/Cloud Club",
  parameters: { layout: "fullscreen" },
};
export default meta;
export const Home = () => <Preview />;
const question = move(start(), "choose");
export const MerchDesk = () => <Preview initial={question} />;
export const WithHint = () => <Preview initial={move(question, "hint")} />;
export const Feedback = () => (
  <Preview initial={move(question, { answer: 30 })} />
);
export const Rehearsal = () => (
  <Preview
    initial={move(move(move(question, { answer: 30 }), "later"), "accept")}
  />
);
export const Finish = () => <Preview initial={move(start(), "pass")} />;
export const Bonus = () => <Encore tracks={encore.tracks} finish={() => {}} />;

export const PhoneHome = {
  render: Home,
  globals: { viewport: { value: "mobile1" } },
};
export const RehearsalInvite = () => (
  <Preview initial={move(move(question, { answer: 30 }), "later")} />
);

export const PhoneExercise = {
  render: MerchDesk,
  globals: { viewport: { value: "mobile1" } },
};
export const TabletHint = {
  render: WithHint,
  globals: { viewport: { value: "tablet" } },
};
export const ReducedMotion = {
  render: Home,
  parameters: { chromatic: { prefersReducedMotion: "reduce" } },
};
