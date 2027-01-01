import { useState } from "react";
import type { World } from "../../components/learner/world";
import { useText } from "../../i18n/Language";
import { Choices } from "../../components/ui/Choices";
import {
  Music,
  Ticket,
  Check,
  Sparkles,
  ArrowRight,
} from "../../components/ui/icons";
import s from "./club.module.css";

export const cloud: World = {
  className: s.club,
  primary: s.primary,
  secondary: s.text,
  kicker: s.kicker,
  cue: s.cue,
  hintLabel: "Get a hint",
  invite:
    "Mint’s ready to practise the choreography. Can you help split the rehearsal time?",
  next: "Preview rehearsal · Day 5",
  review: "Review session",
  finish: "Finish show",
};
export type Page =
  "Home" | "Tour" | "Pass" | "Collection" | "Poster" | "Session" | "Encore";
const charms = { Star: "★", Moon: "☾", Heart: "♥" };
type Charm = keyof typeof charms;

function Pass({ charm }: { charm: Charm }) {
  const tr = useText();
  return (
    <div className={s.pass}>
      <div className={s.photo} />
      <span aria-label={tr(charm)} className={s.charm}>
        {charms[charm]}
      </span>
      <b>{tr("CREW")}</b>
      <div className={s.barcode} />
    </div>
  );
}

export function Pages({
  page,
  go,
  initial,
  done,
  hasFirst,
  hasSecond,
  canStart,
  canContinue,
  resume,
  followUp,
  decline,
}: {
  page: Page;
  go: (page: Page) => void;
  initial: boolean;
  done: boolean;
  hasFirst: boolean;
  hasSecond: boolean;
  canStart: boolean;
  canContinue: boolean;
  resume: () => void;
  followUp: () => void;
  decline: () => void;
}) {
  const tr = useText();
  const [charm, choose] = useState<Charm>("Star");
  const [saved, save] = useState<Charm>();
  const cta = initial
    ? "Start the show"
    : done
      ? "Session notes"
      : "Continue session";
  return (
    <>
      {page === "Home" && (
        <>
          <span className={s.kicker}>{tr("Week 01 · Ratios")}</span>
          <h1>{tr("The debut show")}</h1>
          <p>
            {tr(
              "“I’m Mint! Join my crew and help get LUMA ready for our first show.”",
            )}
          </p>
          <button
            className={s.primary}
            onClick={() => (saved || !initial ? resume() : go("Pass"))}
          >
            {tr(cta)}
            <ArrowRight width={21} />
          </button>
          <button className={s.text} onClick={() => go("Tour")}>
            {tr("See this week’s setlist")}
          </button>
        </>
      )}
      {page === "Tour" && (
        <>
          <span className={s.kicker}>{tr("The debut show")}</span>
          <h1>{tr("This week’s setlist")}</h1>
          <button
            className={s.ticket}
            onClick={() => {
              choose(saved ?? "Star");
              go("Pass");
            }}
          >
            <b>01</b>
            {tr("Crew pass")} {saved ? charms[saved] : <Sparkles width={26} />}
          </button>
          <button className={s.ticket} disabled={!canStart} onClick={resume}>
            <b>02</b>
            {tr("Merch desk")}{" "}
            {hasFirst ? <Check width={24} /> : <Ticket width={26} />}
          </button>
          <button
            className={s.ticket}
            disabled={!canContinue}
            onClick={followUp}
          >
            <b>03</b>
            {tr("Rehearsal")}{" "}
            {hasSecond ? <Check width={24} /> : <Music width={26} />}
          </button>
          {initial && (
            <p>
              {tr("Try the merch desk first, then come back for rehearsal.")}{" "}
              <button className={s.decline} onClick={decline}>
                {tr("Pass")}
              </button>
            </p>
          )}
          {!initial && (
            <button className={s.primary} onClick={resume}>
              {tr(cta)}
            </button>
          )}
        </>
      )}
      {page === "Pass" && (
        <>
          <h1>{tr("Design your pass")}</h1>
          <Pass charm={charm} />
          <Choices
            label={tr("Choose a charm")}
            options={["Star", "Moon", "Heart"] as const}
            value={charm}
            onChange={choose}
            variant="brief"
            format={(name) => charms[name] + " " + tr(name)}
          />
          <button
            className={s.primary}
            onClick={() => {
              save(charm);
              go("Tour");
            }}
          >
            {tr("Save pass")}
          </button>
          <button className={s.text} onClick={() => go("Tour")}>
            {tr("Back to setlist")}
          </button>
        </>
      )}
      {page === "Collection" && (
        <>
          <span className={s.kicker}>{tr("LUMA · Vol. 01")}</span>
          <h1>{tr("My collection")}</h1>
          <div className={s.binder}>
            <button
              onClick={() => {
                choose(saved ?? "Star");
                go("Pass");
              }}
            >
              {saved ? <Pass charm={saved} /> : <>{tr("+ Crew pass")}</>}
            </button>
            <button className={s.art} onClick={() => go("Poster")}>
              LUMA<small>{tr("Show poster ↗")}</small>
            </button>
            <div>
              {hasFirst ? (
                <>
                  <span>✦</span>
                  {tr("Merch pin")}
                </>
              ) : (
                tr("Merch desk")
              )}
            </div>
            <div>
              {hasSecond ? (
                <>
                  <Music width={35} /> {tr("Soundcheck")}
                </>
              ) : (
                tr("Rehearsal")
              )}
            </div>
          </div>
          <button className={s.primary} onClick={() => go("Poster")}>
            {tr("View poster")}
          </button>
          {done && (
            <button className={s.text} onClick={() => go("Encore")}>
              {tr("Encore · 3 bonus tracks")}
            </button>
          )}
          {!initial && (
            <button className={s.text} onClick={resume}>
              {tr(cta)}
            </button>
          )}
        </>
      )}
      {page === "Poster" && (
        <>
          <div className={s.poster}>
            <h1>LUMA</h1>
            <div className={s.still} />
            <strong>
              {charms[saved ?? "Star"]} {tr("The debut show")}
            </strong>
            <small>{tr("CLOUD CLUB · MINT EDITION")}</small>
          </div>
          <button className={s.text} onClick={() => go("Collection")}>
            {tr("Back to collection")}
          </button>
        </>
      )}
    </>
  );
}
