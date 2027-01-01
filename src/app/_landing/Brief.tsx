"use client";
import { useState } from "react";
import { Check, Lightbulb, MailOpen } from "../../components/ui/icons";
import { Choices } from "../../components/ui/Choices";
import s from "./home.module.css";

const examples = [
  {
    label: "Worked it out",
    result:
      "On Friday, after an invitation, Sam answered a new ratio question correctly without a hint.",
    limit: "We haven’t seen how Sam got there.",
    action:
      "Give Sam room to try the next problem first. Stay nearby if they ask.",
  },
  {
    label: "Needed a hint",
    result:
      "On Friday, Sam solved a new ratio problem after a hint about equal shares.",
    limit: "We don’t yet know if Sam can spot those shares alone.",
    action:
      "Offer to draw the groups together and let Sam decide how many to draw.",
  },
  {
    label: "Skipped the follow-up",
    result: "There’s no second attempt to compare this week.",
    limit: "We don’t know how Sam would approach a new example.",
    action:
      "Leave the invitation open. Sam can choose another problem when they’re ready.",
  },
];
export function Brief() {
  const [example, setExample] = useState(examples[0]);
  return (
    <section className={s.week} id="week">
      <div>
        <div className={s.label}>
          <MailOpen width={19} height={19} /> Sample weekly brief
        </div>
        <h2>What would you do tonight?</h2>
        <p>
          Sam’s tutor said they worked on ratios. See how your next step might
          change depending on what happened later in the week.
        </p>
        <div className="mt-7">
          <Choices
            variant="brief"
            label="Choose a sample outcome"
            options={examples.map((item) => item.label)}
            value={example.label}
            onChange={(label) =>
              setExample(examples.find((item) => item.label === label)!)
            }
          />
        </div>
      </div>
      <article className={s.note} aria-live="polite" aria-atomic="true">
        <div className={s.caption}>
          Year 8 maths · Ratios{" "}
          <span>
            <Check width={16} height={16} />
            Shared by Sam
          </span>
        </div>
        <h3>Sam’s week</h3>
        <p>
          On Monday, Sam split 42 badges into two groups correctly with a hint.{" "}
          {example.result} {example.limit}
        </p>
        <div>
          <strong>
            <Lightbulb width={19} height={19} />
            One thing to try
          </strong>
          <p>{example.action}</p>
        </div>
      </article>
    </section>
  );
}
