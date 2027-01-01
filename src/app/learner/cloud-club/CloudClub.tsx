"use client";
import { useState, useRef, useEffect, useReducer } from "react";
import { start, move, supported } from "../../../learning/pilot";
import { lesson } from "../../../content/ratios";
import { Session } from "../../../components/learner/Session";
import { WorkProvider } from "../../../components/learner/work";
import ex from "../../../components/learner/exercise.module.css";
import { Pages, cloud, type Page } from "../../../worlds/cloud-club/Pages";
import { Mint } from "../../../worlds/cloud-club/Mint";
import { encore } from "../../../content/cloud-club";
import { Encore } from "../../../components/learner/Encore";
import {
  Home,
  Ticket,
  Collection,
  Sparkles,
} from "../../../components/ui/icons";
import s from "../../../worlds/cloud-club/club.module.css";
import { useText } from "../../../i18n/Language";
import { LanguageSelector } from "../../../components/ui/LanguageSelector";

type State = ReturnType<typeof start>;
type Props = {
  state: State;
  send: (event: Parameters<typeof move>[1]) => void;
  family?: boolean;
  busy?: boolean;
  exit?: () => void;
  error?: string;
};
export function Preview({ initial = start() }: { initial?: State }) {
  const [state, send] = useReducer(move, initial);
  return (
    <WorkProvider lifetime={state.scene + state.task + state.attempts.length}>
      <CloudClub state={state} send={send} />
    </WorkProvider>
  );
}
export function CloudClub({
  state,
  send,
  family = false,
  busy = false,
  exit,
  error,
}: Props) {
  const [page, go] = useState<Page>(
    state.scene === "choose" ? "Home" : "Session",
  );
  const title = useRef<HTMLDivElement>(null);
  const { scene, task, attempts } = state;
  const done = scene === "review" || scene === "done";
  const first = task === lesson.order[0];
  const playing = page === "Session";
  const exercise = (playing && scene === "question") || page === "Encore";
  const tr = useText();
  useEffect(() => {
    const h =
      title.current?.querySelector<HTMLHeadingElement>("h1:not([hidden] *)");
    if (h) {
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [page, scene]);
  function resume() {
    go("Session");
    if (scene === "choose") send("choose");
  }
  return (
    <div
      lang={tr.locale}
      className={cloud.className}
      aria-busy={busy}
      data-page={page}
      data-exercise={exercise}
    >
      <div className={s.sky} aria-hidden="true">
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
      </div>
      <div role="banner" className={s.top}>
        {exercise ? (
          <>
            <button onClick={() => go("Home")}>
              <Home width={19} />
              {tr("Home")}
            </button>
            {family && <button onClick={exit}>{tr("Classic view")}</button>}
            <LanguageSelector />
          </>
        ) : (
          <>
            <span>
              <Sparkles width={22} />
              Cloud Club
            </span>
            {family ? (
              <button onClick={exit}>{tr("Classic view")}</button>
            ) : (
              <small>{tr("Preview · This tab only")}</small>
            )}
          </>
        )}
      </div>
      <main className={s.layout} ref={title}>
        {!exercise && (
          <div className={s.stage} data-large={page === "Home"}>
            <div className={s.logo}>
              LUMA<span>✦</span>
            </div>
            {page === "Home" ? <Mint /> : <div className={s.still} />}
            <span className={s.signature}>MINT ✦ 01</span>
          </div>
        )}
        <div className={s.panel + " " + ex.surface}>
          {error && <p role="alert">{error}</p>}
          <fieldset disabled={busy}>
            <Pages
              page={page}
              go={go}
              initial={scene === "choose"}
              done={done}
              hasFirst={attempts.some((a) => a.task === lesson.order[0])}
              hasSecond={attempts.some((a) => a.task === lesson.order[1])}
              canStart={first && !done && scene !== "invite"}
              canContinue={
                !done && (!first || scene === "invite" || scene === "result")
              }
              resume={resume}
              decline={() => {
                send("pass");
                go("Session");
              }}
              followUp={() => {
                if (first && scene === "result") send("later");
                go("Session");
              }}
            />
            {page === "Encore" && (
              <Encore tracks={encore.tracks} finish={() => go("Poster")} />
            )}

            <div hidden={!playing}>
              {!done || (family && scene === "review") || !supported(state) ? (
                <Session
                  state={state}
                  send={send}
                  world={cloud}
                  preview={!family}
                  onPrivate={() => go("Collection")}
                />
              ) : (
                <>
                  <h1>{tr("That’s a wrap!")}</h1>
                  <p>
                    {attempts.length
                      ? tr("Your show poster is ready. Nothing was shared.")
                      : tr("Nothing was shared.")}
                  </p>
                </>
              )}
              {done && supported(state) && (
                <>
                  <button
                    className={s.primary}
                    onClick={() => go("Collection")}
                  >
                    {tr("Open collection")}
                  </button>
                  {!family && (
                    <button
                      className={s.text}
                      onClick={() => {
                        send("reset");
                        go("Home");
                      }}
                    >
                      {tr("Play again")}
                    </button>
                  )}
                </>
              )}
            </div>
          </fieldset>
        </div>
      </main>
      {!exercise && (
        <nav aria-label="Cloud Club" className={s.nav}>
          {(
            [
              ["Home", Home],
              ["Tour", Ticket],
              ["Collection", Collection],
            ] as const
          ).map(([label, Icon]) => (
            <button
              key={label}
              aria-current={
                (page === "Pass" || playing
                  ? "Tour"
                  : page === "Poster"
                    ? "Collection"
                    : page) === label
                  ? "page"
                  : undefined
              }
              onClick={() => go(label)}
            >
              <Icon width={22} />
              {tr(label)}
            </button>
          ))}
        </nav>
      )}
      {!family && !exercise && (
        <small role="contentinfo" className={s.notice}>
          {tr("Sample activity · Refreshing clears your session.")}
        </small>
      )}
    </div>
  );
}
