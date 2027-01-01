import type { PlainMessage } from "../../i18n/messages";
export type World = Readonly<{
  className?: string;
  primary?: string;
  secondary?: string;
  kicker?: string;
  cue?: string;
  hintLabel?: "Hint" | "Get a hint";
  invite?: PlainMessage;
  next?: PlainMessage;
  finish?: PlainMessage;
  review?: PlainMessage;
}>;
export const plain: World = {};

export type DailyWorld = {
  name: string;
  className?: string;
  Companion?: React.ComponentType;
};
