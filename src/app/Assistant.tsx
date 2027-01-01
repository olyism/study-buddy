import { languages } from "../i18n/locales";
import { useText, useLanguage } from "../i18n/Language";
import { Disclosure } from "../components/ui/Disclosure";
import { CheckOption } from "../components/ui/Choices";
import { useEffect, useState } from "react";
import type { Locale } from "./Weekly";
import { defaultProfile, type Profile } from "../learning/study";

const words = {
  "en-AU": [
    "Parent AI advisor",
    "I’m a parent and agree to send the six topic scores and language to OpenAI via Vercel AI Gateway for this request. Providers may retain data. Check AI advice before using it.",
    "Family access code",
    "Get advice",
    "AI is off. The site owner needs to enable it.",
    "Check the access code or try again later.",
    "Checking…",
  ],
  "zh-Hans": [
    "给家长的 AI 建议",
    "我是家长，同意本次通过 Vercel AI Gateway 将六个主题的答对题数、总题数和所选语言发送给 OpenAI。服务商可能会保留这些数据。采纳 AI 的建议前，请先核实。",
    "家庭访问码",
    "获取建议",
    "AI 尚未启用，需由网站管理员设置。",
    "请检查访问码或稍后重试。",
    "检查中…",
  ],
  "zh-Hant": [
    "給家長的 AI 建議",
    "我是家長，同意這次透過 Vercel AI Gateway 將六個單元的答對題數、總題數和選用的語言傳送給 OpenAI。服務業者可能會保留這些資料。採用 AI 的建議前，請先確認內容是否正確。",
    "家庭存取碼",
    "取得建議",
    "AI 尚未啟用，需由網站管理員設定。",
    "請檢查存取碼或稍後再試。",
    "檢查中…",
  ],
};
function useAvailability() {
  const [enabled, setEnabled] = useState<boolean>();
  useEffect(() => {
    fetch("/api/coach")
      .then((r) => r.json())
      .then((v) => setEnabled(!!v.enabled))
      .catch(() => setEnabled(false));
  }, []);
  return enabled;
}
function RequestButton({
  payload,
  label,
  notice,
  locale = "en-AU",
  receive,
}: {
  payload: Record<string, unknown>;
  label?: string;
  notice?: string;
  locale?: Locale;
  receive: (text: string) => void;
}) {
  const enabled = useAvailability();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const t = words[locale];
  if (!enabled) return <p>{enabled === false ? t[4] : t[6]}</p>;
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        if (pending || !data.has("agree")) return;
        setPending(true);
        setError(false);
        try {
          const r = await fetch("/api/coach", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...payload,
              consent: true,
              code: data.get("code"),
            }),
          });
          if (!r.ok) throw Error();
          const { message } = await r.json();
          if (form.isConnected) receive(message);
        } catch {
          setError(true);
        } finally {
          form.reset();
          setPending(false);
        }
      }}
    >
      <fieldset disabled={pending}>
        <label>
          {t[2]}
          <input
            required
            className="field"
            name="code"
            type="password"
            autoComplete="off"
          />
        </label>
        <label>
          <input type="checkbox" name="agree" required /> {notice ?? t[1]}
        </label>
        <button className="primary">{pending ? t[6] : (label ?? t[3])}</button>
      </fieldset>
      {error && <p role="alert">{t[5]}</p>}
    </form>
  );
}
export function Advisor({
  scores,
  locale,
}: {
  scores: number[][];
  locale: Locale;
}) {
  const [result, set] = useState("");

  return (
    <div className="ai">
      <Disclosure title={words[locale][0]}>
        {" "}
        <RequestButton
          payload={{ task: "advice", scores, locale }}
          locale={locale}
          receive={set}
        />
        <p role="status">{result}</p>
      </Disclosure>
    </div>
  );
}
async function shrink(file: File) {
  if (!file.type.startsWith("image/") || file.size > 12000000) throw Error();
  const bitmap = await createImageBitmap(file);
  const c = document.createElement("canvas");
  const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
  c.width = bitmap.width * scale;
  c.height = bitmap.height * scale;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(bitmap, 0, 0, c.width, c.height);
  bitmap.close();
  const data = c.toDataURL("image/jpeg", 0.82);
  if (data.length > 2800000) throw Error();
  return data;
}
export function Homework({
  home,
  profile = defaultProfile,
}: {
  home: () => void;
  profile?: Profile;
}) {
  const tr = useText();
  const { locale } = useLanguage();
  const enabled = useAvailability();
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [work, setWork] = useState("");
  const [confirmed, confirm] = useState(false);
  const [result, setResult] = useState("");
  function edit(v: string) {
    setWork(v.slice(0, 1500));
    confirm(false);
    setResult("");
  }
  const consent = tr(
    " to OpenAI via Vercel AI Gateway for this request. Providers may retain data.",
  );
  return (
    <section className="ai">
      <h1>{tr("Homework check")}</h1>
      {enabled !== true ? (
        <>
          <p>
            {enabled === false
              ? tr(
                  "AI homework checking is currently off. You can still practise all six topics and see worked solutions.",
                )
              : words[locale][6]}
          </p>
          <button onClick={home}>{tr("Back to dashboard")}</button>
        </>
      ) : (
        <>
          <p>
            {tr(
              "With a parent, photograph one maths problem and your working, or type them below. Leave out names, faces and school details. Nothing is saved to your history.",
            )}
          </p>
          <label>
            {tr("Take or choose a photo")}
            <input
              className="field"
              type="file"
              accept="image/*"
              disabled={busy}
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                setBusy(true);
                setInvalid(false);
                setImage("");
                edit("");
                try {
                  setImage(await shrink(file));
                } catch {
                  setInvalid(true);
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
          {invalid && (
            <p role="alert">{tr("Try a smaller JPEG or PNG under 12 MB.")}</p>
          )}
          {image && (
            <>
              {/* A local canvas JPEG never needs the image optimiser. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={tr("Your exercise")}
                className="max-h-72 mx-auto"
              />
              {!work && (
                <RequestButton
                  locale={locale}
                  key={image.slice(-100)}
                  payload={{ task: "read", image }}
                  label={tr("Read handwriting")}
                  notice={
                    tr("I’m a parent and agree to send this photo") + consent
                  }
                  receive={edit}
                />
              )}
            </>
          )}
          <label>
            {tr("Question, working and answer")}
            <textarea
              rows={4}
              maxLength={1500}
              className="field"
              value={work}
              onChange={(e) => edit(e.target.value)}
            />
          </label>
          {work.trim() && (
            <CheckOption
              checked={confirmed}
              onChange={confirm}
              label={tr("I checked the text against my work. It matches.")}
            />
          )}
          {confirmed && (
            <RequestButton
              locale={locale}
              payload={{
                task: "mark",
                locale,
                confirmed,
                work,
                year: profile.year,
                interest: profile.interest,
              }}
              label={tr("Check my work")}
              notice={
                tr(
                  "I’m a parent and agree to send the confirmed text, Year {year}, {interest} and language ({language})",
                  {
                    year: profile.year,
                    interest: tr(profile.interest),
                    language: languages[locale].name,
                  },
                ) + consent
              }
              receive={setResult}
            />
          )}
          {result && (
            <div className="note" role="status">
              {tr("AI feedback · Check with a teacher")}
              <p className="whitespace-pre-wrap">{result}</p>
            </div>
          )}
          <button onClick={home}>{tr("Back to dashboard")}</button>
        </>
      )}
    </section>
  );
}
