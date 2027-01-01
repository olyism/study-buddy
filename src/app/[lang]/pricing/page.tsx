import { AppLink } from "../../_landing/AppLink";
import { translator } from "../../../i18n/messages";

import { seo, pageLocale, type Params } from "../marketing";
import styles from "./pricing.module.css";

import { ArrowRight, Sun } from "../../../components/ui/icons";
import { PlanCard, plans, type Plan } from "../../../components/ui/PlanCard";
import { Header } from "../../_landing/Header";
import s from "../../_landing/home.module.css";

export async function generateMetadata({ params }: Params) {
  const locale = await pageLocale(params);
  const tr = translator(locale);
  return seo(
    locale,
    "/pricing",
    tr("Pricing · Study Buddy"),
    tr("Compare three proposed plans for one NSW Year 8 maths learner."),
  );
}
export default async function Pricing({ params }: Params) {
  const locale = await pageLocale(params);
  const tr = translator(locale);

  return (
    <div className={s.home}>
      <Header locale={locale} pricing />
      <div id="content" role="main" tabIndex={-1} className={styles.pricing}>
        <div className={s.label}>
          <Sun width={20} height={20} /> {tr("Pricing preview")}
        </div>
        <h1 className={styles.title}>
          {tr("What fits")}{" "}
          <em className={styles.accent}>{tr("your family?")}</em>
        </h1>
        <p>
          {tr(
            "Proposed monthly prices for one NSW Year 8 maths learner. Sign-up isn’t open yet.",
          )}
        </p>
        <div className={styles.options}>
          {(Object.keys(plans) as Plan[]).map((plan) => (
            <PlanCard locale={locale} key={plan} plan={plan} />
          ))}
        </div>
        <p className={styles.privacy}>
          {tr("On every plan, your child chooses what to share with you.")}
        </p>
        <AppLink locale={locale} className={s.demo} href="/pilot">
          {tr("Try the demo")} <ArrowRight width={18} height={18} />
        </AppLink>
      </div>
    </div>
  );
}
