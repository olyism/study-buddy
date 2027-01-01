import { Disclosure } from "../components/ui/Disclosure";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  PencilLine,
  CalendarDays,
  MessageCircleHeart,
  Sun,
} from "lucide-react";
import illustration from "./_landing/family.webp";
import { Brief } from "./_landing/Brief";
import s from "./_landing/home.module.css";

export const metadata = {
  title: "Study Buddy · Maths support for families",
  description:
    "See how your child tackles maths, what they can do on their own and where a little help might count.",
};

function Wordmark() {
  return (
    <Link className={s.logo} href="#top" aria-label="Study Buddy home">
      <svg
        width="44"
        height="42"
        viewBox="0 0 44 42"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 9V3M13 11l-4-5m22 5 4-5"
          stroke="#df7726"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M21 20Q14 13 2 14L3 34Q13 33 21 39ZM23 20Q30 13 42 14L41 34Q31 33 23 39Z"
          fill="currentColor"
        />
        <path
          d="M8 21q5 0 8 3m12 0q3-3 8-3"
          stroke="#fcf9ef"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      Study Buddy
    </Link>
  );
}

const steps = [
  [
    PencilLine,
    "Start with their work",
    "Your child picks a maths problem from class. They can try their own way, ask for a hint or pass.",
  ],
  [
    CalendarDays,
    "Try it another day",
    "A few days later, a new example gives them a chance to use the same idea before anyone reminds them how.",
  ],
  [
    MessageCircleHeart,
    "Choose what to share",
    "Your child can edit the weekly note, share it with you or keep it private. You see only what they approve.",
  ],
] as const;

const questions = [
  [
    "Is this another set of homework?",
    "The starting point is a question your child already has. The one extra invitation is to try a similar problem a few days later. They can always pass.",
  ],
  [
    "What if my child already has a tutor?",
    "Keep working with them. The note can help you see what happened between lessons. If the tutor already gives you that detail, you may have everything you need.",
  ],
  [
    "Can I see all my child’s answers?",
    "No. Your child previews a short note and chooses what to share. They can change their mind and withdraw it. Private work and conversations stay out of the note.",
  ],
  [
    "Which subjects and year levels are covered?",
    "The first example uses NSW Year 8 maths. It explores one skill at a time. One good answer can’t tell us how a child is going across a whole subject.",
  ],
  [
    "Can my family sign up?",
    "This is a concept preview with fictional examples. You can try the family demo without an account. There’s no subscription or payment. Please leave real schoolwork and personal details out of the demo.",
  ],
];

export default function Home() {
  return (
    <div id="top" className={s.home}>
      <header className={s.bar}>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Wordmark />
        <nav aria-label="Main">
          <Link href="#how">How it works</Link>
          <Link href="#week">Weekly brief</Link>
          <Link href="#faq">FAQs</Link>
        </nav>
        <Link className={s.open} href="/app">
          Open app <ArrowUpRight size={18} />
        </Link>
      </header>
      <div id="content" tabIndex={-1} role="main">
        <section className={s.hero}>
          <div>
            <div className={s.label}>
              <Sun size={20} /> Maths support for families
            </div>
            <h1>
              Know when to
              <br />
              step in. And when
              <br />
              to{" "}
              <em>
                step back.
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
              See what your child can do on their own, where they need a hand
              and what to try next. All in one short weekly note.
            </p>
            <div className={s.buttons}>
              <Link href="#week" className={s.primary}>
                See a sample brief <ArrowRight size={19} />
              </Link>
              <Link href="/pilot" className={s.demo}>
                Try the demo <ArrowUpRight size={18} />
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
                  <Icon size={33} strokeWidth={1.8} />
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
      </div>
      <footer className={s.foot}>
        <Wordmark />
        <span>Concept preview · Fictional examples</span>
        <Link href="/pilot">
          Try the family demo <ArrowUpRight size={18} />
        </Link>
      </footer>
    </div>
  );
}
