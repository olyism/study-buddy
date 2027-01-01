"use client";
import { DailyPreview } from "../DailyPreview";
import { clubCopy } from "../../../content/ratios/daily";
import { Mint } from "../../../worlds/cloud-club/Mint";
import s from "../../../worlds/cloud-club/club.module.css";
export function Today() {
  return (
    <DailyPreview
      world={{ name: "Cloud Club", className: s.daily, Companion: Mint }}
      copy={clubCopy}
    />
  );
}
