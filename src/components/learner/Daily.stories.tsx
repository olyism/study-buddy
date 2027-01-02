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

import { History } from "./History";
import { evidence } from "../../learning/history";
import { rooftopCopy } from "../../content/ratios/daily";
export const RooftopWeekTwo = () => (
  <Daily
    {...sample}
    days={Array.from({ length: 7 }, (_, i) => "2027-01-0" + (i + 1))}
    today="2027-01-08"
    copy={rooftopCopy}
    world={{ name: "Rooftop Rescue" }}
  />
);
export const HistorySample = () => (
  <History
    failed={false}
    save={() => {}}
    entries={[
      evidence(sample.today, 0, false, [
        [{ response: 7, hint: false }],
        [
          { response: 12, hint: false },
          { response: 30, hint: true },
        ],
        [{ response: null, hint: false }],
      ]),
    ]}
  />
);
export const HistoryUnavailable = () => (
  <History failed save={() => {}} entries={null} />
);
