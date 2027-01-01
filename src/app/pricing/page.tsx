import styles from "./pricing.module.css";
import Link from "next/link";
import { ArrowRight, Sun } from "../../components/ui/icons";
import { PlanCard, plans, type Plan } from "../../components/ui/PlanCard";
import { Header } from "../_landing/Header";
import s from "../_landing/home.module.css";

export const metadata = {
  title: "Pricing · Study Buddy",
  description: "Compare three proposed plans for one NSW Year 8 maths learner.",
};

export default function Pricing() {
  return (
    <div className={s.home}>
      <Header pricing />
      <div id="content" role="main" tabIndex={-1} className={styles.pricing}>
        <div className={s.label}>
          <Sun width={20} height={20} /> Pricing preview
        </div>
        <h1 className={styles.title}>
          What fits <em className={styles.accent}>your family?</em>
        </h1>
        <p>
          Proposed monthly prices for one NSW Year 8 maths learner. Sign-up
          isn’t open yet.
        </p>
        <div className={styles.options}>
          {(Object.keys(plans) as Plan[]).map((plan) => (
            <PlanCard key={plan} plan={plan} />
          ))}
        </div>
        <p className={styles.privacy}>
          On every plan, your child chooses what to share with you.
        </p>
        <Link className={s.demo} href="/pilot">
          Try the demo <ArrowRight width={18} height={18} />
        </Link>
      </div>
    </div>
  );
}
