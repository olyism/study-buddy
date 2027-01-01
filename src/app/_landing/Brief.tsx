"use client";
import { useState } from "react";
import { Check, Lightbulb, MailOpen } from "../../components/ui/icons";
import { Choices } from "../../components/ui/Choices";
import s from "./home.module.css";

import { translator } from "../../i18n/messages";
import type { Locale } from "../../i18n/locales";
export function Brief({ locale = "en-AU" }: { locale?: Locale }) {
  const tr = translator(locale);
  const examples = [
    {
      label: tr("Worked it out"),
      result: tr(
        "On Friday, after an invitation, Sam answered a new ratio question correctly without a hint.",
      ),
      limit: tr("We haven’t seen how Sam got there."),
      action: tr(
        "Give Sam room to try the next problem first. Stay nearby if they ask.",
      ),
    },
    {
      label: tr("Needed a hint"),
      result: tr(
        "On Friday, Sam solved a new ratio problem after a hint about equal shares.",
      ),
      limit: tr("We don’t yet know if Sam can spot those shares alone."),
      action: tr(
        "Offer to draw the groups together and let Sam decide how many to draw.",
      ),
    },
    {
      label: tr("Skipped the follow-up"),
      result: tr("There’s no second attempt to compare this week."),
      limit: tr("We don’t know how Sam would approach a new example."),
      action: tr(
        "Leave the invitation open. Sam can choose another problem when they’re ready.",
      ),
    },
  ];

  const [example, setExample] = useState(examples[0]);
  return (
    <section className={s.week} id="week">
      <div>
        <div className={s.label}>
          <MailOpen width={19} height={19} /> {tr("Sample weekly brief")}
        </div>
        <h2>{tr("What would you do tonight?")}</h2>
        <p>
          {tr(
            "Sam’s tutor said they worked on ratios. See how your next step might change depending on what happened later in the week.",
          )}
        </p>
        <div className="mt-7">
          <Choices
            variant="brief"
            label={tr("Choose a sample outcome")}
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
          {tr("Year 8 maths · Ratios")}{" "}
          <span>
            <Check width={16} height={16} />
            {tr("Shared by Sam")}
          </span>
        </div>
        <h3>{tr("Sam’s week")}</h3>
        <p>
          {tr(
            "On Monday, Sam split 42 badges into two groups correctly with a hint.",
          )}{" "}
          {example.result} {example.limit}
        </p>
        <div>
          <strong>
            <Lightbulb width={19} height={19} />
            {tr("One thing to try")}
          </strong>
          <p>{example.action}</p>
        </div>
      </article>
    </section>
  );
}
