import type { Meta } from "@storybook/nextjs-vite";
import * as icons from "./icons";
import { Wordmark } from "../../app/_landing/Header";
import s from "../../app/_landing/home.module.css";
import styles from "./guide.module.css";

export default {
  title: "Foundations/Study Buddy",
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className={s.home}>
        <div className={styles.guide}>
          <Wordmark locale="en-AU" />
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta;

export function Overview() {
  return (
    <>
      <h1>
        Nurture the ingenuity <em>in every child.</em>
      </h1>
      <p>
        Our family pages use a warm, quiet palette. Learning activities use
        bolder colours and rounded lettering. Both give the child room to
        choose.
      </p>
      <h2>Colour</h2>
      <div className={styles.grid}>
        {["green", "leaf", "paper", "sage", "ink", "purple", "mint"].map(
          (name) => (
            <div key={name}>
              <div
                className={styles.swatch}
                style={{ backgroundColor: "var(--" + name + ")" }}
              />
              <code>--{name}</code>
            </div>
          ),
        )}
      </div>
      <h2>Typography</h2>
      <div className={styles.type}>Georgia · Family headlines</div>
      <p>DM Sans · Instructions and parent notes</p>
      <div className={styles.learner}>Nunito · Learner headings</div>
      <h2>Interaction</h2>
      <p>
        Give controls a visible focus ring and at least 44 pixels of height.
        Pair colour with text or a symbol. Keep help and privacy choices
        available on every plan.
      </p>
    </>
  );
}

export function Heroicons() {
  return (
    <>
      <h1>Heroicons</h1>
      <p>
        Use the shared outline set from <code>src/components/ui/icons.ts</code>.
        Pair decorative icons with text. Give icon-only buttons an accessible
        name.
      </p>
      <div className={styles.grid}>
        {Object.entries(icons).map(([name, Icon]) => (
          <div className={styles.tile} key={name}>
            <Icon width={28} height={28} />
            <code>{name}</code>
          </div>
        ))}
      </div>
    </>
  );
}
