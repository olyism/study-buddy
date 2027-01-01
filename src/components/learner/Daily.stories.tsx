import { Daily } from "./Daily";
import { clubCopy } from "../../content/ratios/daily";
const meta = { title: "Learner/Daily", parameters: { layout: "fullscreen" } };
export default meta;
const sample = {
  today: "2027-01-07",
  world: { name: "Study Buddy" },
  copy: clubCopy,
  complete: () => {},
};
export const FirstVisit = () => <Daily {...sample} days={[]} />;
export const Returning = () => (
  <Daily {...sample} days={["2027-01-04", "2027-01-05", "2027-01-06"]} />
);
export const Complete = () => <Daily {...sample} days={[sample.today]} />;
