import { Disclosure } from "../components/ui/Disclosure";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  PencilLine,
  CalendarDays,
  Conversation,
  Sun,
} from "../components/ui/icons";
import illustration from "./_landing/family.webp";
import { Header, Wordmark } from "./_landing/Header";
import { Brief } from "./_landing/Brief";
import s from "./_landing/home.module.css";

export const metadata = {
  title: "Study Buddy · Maths support for families",
  description:
    "Help your child become an independent learner, starting with the maths they’re doing at school.",
};

const steps = [
  [
    PencilLine,
    "Start with their work",
    "Your child chooses a maths problem from class and tries it their way.",
  ],
  [
    CalendarDays,
    "Try it another day",
    "A few days later, they try the same idea on a new problem. Hints are there if needed.",
  ],
  [
    Conversation,
    "Choose what to share",
    "They decide what to share. You get a clearer sense of when to help or step back.",
  ],
] as const;

const questions = [
  [
    "Is this another set of homework?",
    "We start with schoolwork and offer one follow-up. Your child can always pass.",
  ],
  [
    "What if my child already has a tutor?",
    "Keep working with them. Study Buddy shows what your child tried between lessons.",
  ],
  [
    "Can I see all my child’s answers?",
    "No. Your child can edit, decline or withdraw a note. Their private work stays private.",
  ],
  [
    "Which subjects and year levels are covered?",
    "We’re starting with NSW Year 8 maths, one skill at a time.",
  ],
  [
    "Can my family sign up?",
    "Sign-up is coming soon. Try the demo with fictional examples and leave out personal details.",
  ],
];

export default function Home() {
  return (
    <div id="top" className={s.home}>
      <Header />
      <div id="content" tabIndex={-1} role="main">
        <section className={s.hero}>
          <div>
            <div className={s.label}>
              <Sun width={20} height={20} /> Maths support for families
            </div>
            <h1>
              Raise a child <br />
              who knows <br />
              <em>
                how to learn.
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
              Give them the confidence to take the lead, wherever curiosity
              takes them.
            </p>
            <div className={s.buttons}>
              <Link href="/pilot" className={s.primary}>
                Try the demo <ArrowRight width={19} height={19} />
              </Link>
              <Link href="#how" className={s.demo}>
                See how it works
              </Link>
            </div>
          </div>
          <Image
            src={illustration}
            alt="A teenager explaining her maths to her dad at the kitchen table"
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
          <div className={s.label}>How it works</div>
          <h2>One small question at a time.</h2>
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
        <Brief />
        <section id="faq" className={s.faq}>
          <h2>Questions parents ask</h2>
          {questions.map(([title, answer]) => (
            <Disclosure key={title} title={title}>
              {" "}
              <p>{answer}</p>
            </Disclosure>
          ))}
        </section>
        <section className={s.mission}>
          <div className={s.label}>Our mission</div>
          <h2>Nurture the ingenuity in every child.</h2>
          <p>
            Help them think independently, explore boldly and turn their ideas
            into possibilities.
          </p>
          <Link className={s.demo} href="/pricing">
            Explore pricing <ArrowRight width={18} height={18} />
          </Link>
        </section>
      </div>
      <footer className={s.foot}>
        <Wordmark />
        <span>Concept preview · Fictional examples</span>
        <Link href="/pilot">
          Try the family demo <ArrowUpRight width={18} height={18} />
        </Link>
      </footer>
    </div>
  );
}
