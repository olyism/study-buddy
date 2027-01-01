import { AppLink } from "../_landing/AppLink";
import { translator } from "../../i18n/messages";
import { languages } from "../../i18n/locales";
import { seo, pageLocale, type Params } from "./marketing";
import { Disclosure } from "../../components/ui/Disclosure";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  PencilLine,
  CalendarDays,
  Conversation,
  Sun,
} from "../../components/ui/icons";
import illustration from "../_landing/family.webp";
import { Header, Wordmark } from "../_landing/Header";
import { Brief } from "../_landing/Brief";
import s from "../_landing/home.module.css";

export async function generateMetadata({ params }: Params) {
  const locale = await pageLocale(params);
  const tr = translator(locale);
  return seo(
    locale,
    "",
    tr("Study Buddy · Maths support for families"),

    tr(
      "Help your child become an independent learner, starting with the maths they’re doing at school.",
    ),
  );
}
export default async function Home({ params }: Params) {
  const locale = await pageLocale(params);
  const tr = translator(locale);

  const steps = [
    [
      PencilLine,
      tr("Start with their work"),
      tr(
        "Your child chooses a maths problem from class and tries it their way.",
      ),
    ],
    [
      CalendarDays,
      tr("Try it another day"),
      tr(
        "A few days later, they try the same idea on a new problem. Hints are there if needed.",
      ),
    ],
    [
      Conversation,
      tr("Choose what to share"),
      tr(
        "They decide what to share. You get a clearer sense of when to help or step back.",
      ),
    ],
  ] as const;

  const questions = [
    [
      tr("Is this another set of homework?"),
      tr(
        "We start with schoolwork and offer one follow-up. Your child can always pass.",
      ),
    ],
    [
      tr("What if my child already has a tutor?"),
      tr(
        "Keep working with them. Study Buddy shows what your child tried between lessons.",
      ),
    ],
    [
      tr("Can I see all my child’s answers?"),
      tr(
        "No. Your child can edit, decline or withdraw a note. Their private work stays private.",
      ),
    ],
    [
      tr("Which subjects and year levels are covered?"),
      tr("We’re starting with NSW Year 8 maths, one skill at a time."),
    ],
    [
      tr("Can my family sign up?"),
      tr(
        "Sign-up is coming soon. Try the demo with fictional examples and leave out personal details.",
      ),
    ],
  ];

  return (
    <div id="top" className={s.home}>
      <Header locale={locale} />
      <div id="content" tabIndex={-1} role="main">
        <section className={s.hero}>
          <div>
            <div className={s.label}>
              <Sun width={20} height={20} /> {tr("Maths support for families")}
            </div>
            <h1>
              {tr("Raise a child")} <br />
              {tr("who knows")} <br />
              <em>
                {tr("how to learn.")}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 340 18"
                  preserveAspectRatio="none"
                >
                  <path
                    fill="currentColor"
                    d="M2 14Q126 -8 327 6L340 11Q180 2 12 18L0 17Z"
                  />
                </svg>
              </em>
            </h1>
            <p>
              {tr(
                "Give them the confidence to take the lead, wherever curiosity takes them.",
              )}
            </p>
            <div className={s.buttons}>
              <AppLink locale={locale} href="/pilot" className={s.primary}>
                {tr("Try the demo")} <ArrowRight width={19} height={19} />
              </AppLink>
              <Link href="#how" className={s.demo}>
                {tr("See how it works")}
              </Link>
            </div>
          </div>
          <Image
            src={illustration}
            alt={tr(
              "A teenager explaining her maths to her dad at the kitchen table",
            )}
            loading="eager"
            sizes="(max-width: 800px) 95vw, (max-width: 1300px) 50vw, 650px"
          />
        </section>
        <section className={s.how} id="how">
          <svg
            className={s.wave}
            viewBox="0 0 1440 44"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 20Q230 -12 600 19T1190 15Q1350 -3 1440 8V44H0Z" />
          </svg>
          <div className={s.label}>{tr("How it works")}</div>
          <h2>{tr("One small question at a time.")}</h2>
          <div className={s.steps}>
            {steps.map(([Icon, title, detail]) => (
              <div key={title}>
                <span>
                  <Icon width={33} height={33} strokeWidth={1.8} />
                </span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </div>
        </section>
        <Brief locale={locale} />
        <section id="faq" className={s.faq}>
          <h2>{tr("Questions parents ask")}</h2>
          {questions.map(([title, answer]) => (
            <Disclosure key={title} title={title}>
              {" "}
              <p>{answer}</p>
            </Disclosure>
          ))}
        </section>
        <section className={s.mission}>
          <div className={s.label}>{tr("Our mission")}</div>
          <h2>{tr("Nurture the ingenuity in every child.")}</h2>
          <p>
            {tr(
              "Help them think independently, explore boldly and turn their ideas into possibilities.",
            )}
          </p>
          <Link className={s.demo} href={`/${languages[locale].slug}/pricing`}>
            {tr("Explore pricing")} <ArrowRight width={18} height={18} />
          </Link>
        </section>
      </div>
      <footer className={s.foot}>
        <Wordmark locale={locale} />
        <span>{tr("Concept preview · Fictional examples")}</span>
        <AppLink locale={locale} href="/pilot">
          {tr("Try the family demo")} <ArrowUpRight width={18} height={18} />
        </AppLink>
      </footer>
    </div>
  );
}
