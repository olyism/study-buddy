import { useState } from "react";
import type { Meta } from "@storybook/nextjs-vite";
import { Choices, CheckOption } from "./Choices";
import { Disclosure } from "./Disclosure";
import { Modal, ConfirmAction } from "./Modal";
import { Brief } from "../../app/_landing/Brief";
import s from "../../app/_landing/home.module.css";

export default { title: "Components/Controls" } satisfies Meta;

export function Profile() {
  const [year, setYear] = useState("Year 8");
  return (
    <Choices
      label="School year"
      variant="profile"
      value={year}
      options={["Year 7", "Year 8"]}
      onChange={setYear}
    />
  );
}
export function Sharing() {
  const [checked, setChecked] = useState(false);
  return (
    <CheckOption
      label="Include my explanation"
      checked={checked}
      onChange={setChecked}
    />
  );
}
export function Question() {
  return (
    <div className={s.home} style={{ padding: 24, minHeight: 0 }}>
      <div className={s.faq} style={{ padding: 0 }}>
        <Disclosure title="Who sees my work?">
          <p>You choose what to share.</p>
        </Disclosure>
      </div>
    </div>
  );
}
export function Help() {
  return (
    <Modal
      title="How hints work"
      trigger={<button className="help">Open help</button>}
    >
      <p>Try a hint whenever you need one.</p>
    </Modal>
  );
}
export function Confirmation() {
  const [cleared, setCleared] = useState(false);
  return (
    <>
      <ConfirmAction
        title="Clear this example?"
        description="Only the sample changes."
        trigger={<button className="help">Clear example</button>}
        action="Clear"
        onConfirm={() => setCleared(true)}
      />
      <p role="status">{cleared ? "Example cleared." : "Example ready."}</p>
    </>
  );
}
export function WeeklyBrief() {
  return (
    <div className={s.home}>
      <Brief />
    </div>
  );
}
