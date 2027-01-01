import { translator } from "../../i18n/messages";
import type { Locale } from "../../i18n/locales";
import { Check, Family, Lightbulb, Teacher } from "./icons";
import styles from "./PlanCard.module.css";

export const plans = {
  Free: {
    icon: Lightbulb,
    price: 0,
    detail: "A little maths to explore each week.",
    features: [
      "One weekly challenge from our library",
      "Hints and a worked example",
      "A short note your child can share",
    ],
  },
  Together: {
    icon: Family,
    price: 79,
    detail: "Personalised practice that builds on last week.",
    features: [
      "Four check-ins a month using your child’s schoolwork",
      "AI guidance and follow-up questions tailored to them",
      "Progress over time and a next step for you",
    ],
  },
  "Teacher Premium": {
    icon: Teacher,
    price: 399,
    detail: "A dedicated maths teacher who gets to know your child.",
    features: [
      "Everything in Together",
      "One-to-one guidance from the same teacher",
      "A personal update from their teacher each week",
    ],
  },
} as const;
export type Plan = keyof typeof plans;
export function PlanCard({
  plan,
  locale = "en-AU",
}: {
  plan: Plan;
  locale?: Locale;
}) {
  const tr = translator(locale);
  const { price, detail, features, icon: Icon } = plans[plan];
  return (
    <section aria-label={tr(plan)} className={styles.plan}>
      <div className={styles.symbol}>
        <Icon aria-hidden width={26} height={26} />
      </div>
      <h2 className={styles.name}>{tr(plan)}</h2>
      <div className={styles.amount}>
        <span className={styles.price}>A${price}</span> {tr("/ month")}
      </div>
      <p className={styles.detail}>{tr(detail)}</p>
      <ul className={styles.list}>
        {features.map((item) => (
          <li key={item} className={styles.item}>
            <Check
              aria-hidden
              className={styles.check}
              width={18}
              height={18}
              strokeWidth={2}
            />
            {tr(item)}
          </li>
        ))}
      </ul>
      <button type="button" disabled data-ui="" className={styles.soon}>
        {tr("Coming soon")}
      </button>
    </section>
  );
}
