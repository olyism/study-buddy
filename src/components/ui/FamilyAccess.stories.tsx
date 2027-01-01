import { LanguageProvider } from "../../i18n/Language";
import type { Meta } from "@storybook/nextjs-vite";
import { FamilyDevices, FamilyLogin } from "./FamilyAccess";
import s from "../../app/pilot/pilot.module.css";
export default {
  title: "Components/Family access",
  decorators: [
    (Story) => (
      <div className={s.shell}>
        <div className="max-w-xl">
          <Story />
        </div>
      </div>
    ),
  ],
} satisfies Meta;
export const Parent = () => (
  <FamilyLogin parent change={false} busy={false} onLogin={() => {}} />
);
export const FirstVisit = () => (
  <FamilyLogin parent change busy={false} onLogin={() => {}} />
);
export const Learner = () => (
  <FamilyLogin parent={false} change={false} busy={false} onLogin={() => {}} />
);
export const Pairing = () => (
  <FamilyDevices
    code="example-only"
    busy={false}
    paired={false}
    manage={() => {}}
  />
);
export const Connected = () => (
  <FamilyDevices code="" busy={false} paired manage={() => {}} />
);

export const ParentSimplified = () => (
  <LanguageProvider initial="zh-Hans">
    <Parent />
    <FirstVisit />
  </LanguageProvider>
);
export const LearnerTraditional = () => (
  <LanguageProvider initial="zh-Hant">
    <Learner />
  </LanguageProvider>
);
export const PairingTraditional = () => (
  <LanguageProvider initial="zh-Hant">
    <Pairing />
  </LanguageProvider>
);
export const ConnectedSimplified = () => (
  <LanguageProvider initial="zh-Hans">
    <Connected />
  </LanguageProvider>
);
