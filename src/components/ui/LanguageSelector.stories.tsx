import type { Meta } from "@storybook/nextjs-vite";
import { LanguageProvider } from "../../i18n/Language";
import { LanguageSelector } from "./LanguageSelector";

export default {
  title: "Components/Language selector",
  component: LanguageSelector,
} satisfies Meta<typeof LanguageSelector>;
export function English() {
  return (
    <LanguageProvider initial="en-AU">
      <LanguageSelector />
    </LanguageProvider>
  );
}
export function Simplified() {
  return (
    <LanguageProvider initial="zh-Hans">
      <LanguageSelector />
    </LanguageProvider>
  );
}
export function Traditional() {
  return (
    <LanguageProvider initial="zh-Hant">
      <LanguageSelector />
    </LanguageProvider>
  );
}
