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
    "家长 AI 顾问",
    "我是家长，同意本次通过 Vercel AI Gateway 将六个主题的分数和语言发送给 OpenAI。服务商可能保留数据。请核实 AI 建议。",
    "家庭访问码",
    "获取建议",
    "AI 尚未启用，需由网站管理员设置。",
    "请检查访问码或稍后重试。",
    "检查中…",
  ],
  "zh-Hant": [
    "家長 AI 顧問",
    "我是家長，同意本次透過 Vercel AI Gateway 將六個主題的分數和語言傳送給 OpenAI。服務商可能保留資料。請核實 AI 建議。",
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
  const [show, toggle] = useState(false);
  return (
    <div className="ai">
      <button aria-expanded={show} onClick={() => toggle(!show)}>
        {words[locale][0]}
      </button>
      {show && (
        <>
          <RequestButton
            payload={{ task: "advice", scores, locale }}
            locale={locale}
            receive={set}
          />
          <p role="status">{result}</p>
        </>
      )}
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
  const consent =
    " to OpenAI via Vercel AI Gateway for this request. Providers may retain data.";
  return (
    <section className="ai">
      <h1>Homework check</h1>
      {enabled !== true ? (
        <>
          <p>
            {enabled === false
              ? "AI homework checking is currently off. You can still practise all six topics and see worked solutions."
              : words["en-AU"][6]}
          </p>
          <button onClick={home}>Back to dashboard</button>
        </>
      ) : (
        <>
          <p>
            With a parent, photograph one maths problem and your working, or
            type them below. Leave out names, faces and school details. Nothing
            is saved to your history.
          </p>
          <label>
            Take or choose a photo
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
            <p role="alert">Try a smaller JPEG or PNG under 12 MB.</p>
          )}
          {image && (
            <>
              {/* A local canvas JPEG never needs the image optimiser. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt="Your exercise"
                className="max-h-72 mx-auto"
              />
              {!work && (
                <RequestButton
                  key={image.slice(-100)}
                  payload={{ task: "read", image }}
                  label="Read handwriting"
                  notice={"I’m a parent and agree to send this photo" + consent}
                  receive={edit}
                />
              )}
            </>
          )}
          <label>
            Question, working and answer
            <textarea
              rows={4}
              maxLength={1500}
              className="field"
              value={work}
              onChange={(e) => edit(e.target.value)}
            />
          </label>
          {work.trim() && (
            <label>
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => confirm(e.target.checked)}
              />{" "}
              I checked the text against my work. It matches.
            </label>
          )}
          {confirmed && (
            <RequestButton
              payload={{
                task: "mark",
                confirmed,
                work,
                year: profile.year,
                interest: profile.interest,
              }}
              label="Check my work"
              notice={
                `I’m a parent and agree to send the confirmed text, Year ${profile.year} and ${profile.interest}` +
                consent
              }
              receive={setResult}
            />
          )}
          {result && (
            <div className="note" role="status">
              AI feedback · Check with a teacher
              <p className="whitespace-pre-wrap">{result}</p>
            </div>
          )}
          <button onClick={home}>Back to dashboard</button>
        </>
      )}
    </section>
  );
}
